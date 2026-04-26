"""
BCI FastAPI Backend — v2.1
===================
Phase 1 – Motor Imagery (Left/Right Hand prediction via bci_model.pkl)
Phase 2 – Brain-to-Text   (Transformer + LLM sentence generation)
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import numpy as np
import requests
import random
import sys
import os

# ── Make utils importable ─────────────────────────────────────────────────────
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from utils.inference  import load_bci_bundle, predict_trial
from utils.preprocess import generate_synthetic_trial, load_real_dataset, FS_DEFAULT

# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="BCI Prediction API",
    description="Motor Imagery (Phase 1) + Brain-to-Text (Phase 2)",
    version="2.0.0",
)

# CORS Configuration
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Lazy model loader ────────────────────────────────────────────────────────
_model = _scaler = _W = None
_fs = FS_DEFAULT
MODEL_LOADED = False

def get_bci_model():
    """Lazily load the BCI model bundle on first call."""
    global _model, _scaler, _W, _fs, MODEL_LOADED
    if MODEL_LOADED:
        return _model, _scaler, _W, _fs, True
    try:
        _model, _scaler, _W, _fs = load_bci_bundle()
        MODEL_LOADED = True
        print(f"OK: bci_model.pkl loaded on demand (fs={_fs} Hz, W={_W.shape})")
        return _model, _scaler, _W, _fs, True
    except Exception as e:
        print(f"ERROR: Could not load bci_model.pkl: {e}")
        return None, None, None, FS_DEFAULT, False

# ── Load Dataset Lazily ──────────────────────────────────────────────────────
REAL_DATA_X = None
REAL_DATA_Y = None
DATASET_LOADED = False

def get_real_dataset():
    global REAL_DATA_X, REAL_DATA_Y, DATASET_LOADED
    if not DATASET_LOADED:
        try:
            print("Loading real dataset data_set_IVa_al.mat...")
            REAL_DATA_X, REAL_DATA_Y, _ = load_real_dataset()
            DATASET_LOADED = True
            print(f"Dataset loaded: {len(REAL_DATA_X)} trials found.")
        except Exception as e:
            print(f"WARN: Could not load real dataset: {e}")
            DATASET_LOADED = False
    return REAL_DATA_X, REAL_DATA_Y, DATASET_LOADED

# ── Config ────────────────────────────────────────────────────────────────────
OPENROUTER_API_KEY = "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"

# ─────────────────────────────────────────────────────────────────────────────
# REQUEST / RESPONSE SCHEMAS
# ─────────────────────────────────────────────────────────────────────────────

class MIRequest(BaseModel):
    """Motor Imagery prediction request."""
    signal:    Optional[list] = None   # (n_channels, n_samples)
    hand_hint: Optional[str]  = "random"  # "left" | "right" | "random"
    use_real_data: Optional[bool] = True

class TextInput(BaseModel):
    words: list[str]

class BrainInput(BaseModel):
    signal: list


# ─────────────────────────────────────────────────────────────────────────────
# PHASE 1 — MOTOR IMAGERY PREDICTION
# ─────────────────────────────────────────────────────────────────────────────

@app.post("/predict-mi")
def predict_mi(data: MIRequest):
    """Predict Left or Right hand Motor Imagery from an EEG trial."""
    model, scaler, W, fs, loaded = get_bci_model()
    if not loaded:
        raise HTTPException(
            status_code=500,
            detail="bci_model.pkl could not be loaded. Ensure scikit-learn is installed and the model file exists at backend/models/bci_model.pkl."
        )

    try:
        trial = None
        actual_hand = data.hand_hint
        
        if data.signal is not None:
            trial = np.asarray(data.signal, dtype=np.float32)
        elif data.use_real_data:
            X_all, Y_all, dataset_ok = get_real_dataset()
            if dataset_ok and len(X_all) > 0:
                import random as _random
                idx = _random.randint(0, len(X_all) - 1)
                trial = X_all[idx]
                actual_hand = "right" if Y_all[idx] == 1 else "left"
        
        result = predict_trial(model, scaler, W, fs, trial=trial, hand_hint=actual_hand)
        
        if trial is not None and data.signal is None:
            result["actual_hand"] = actual_hand

        result["model_loaded"] = True
        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/generate-trial")
def generate_trial(hand_hint: str = "random", use_real_data: bool = True):
    """Fetch a trial from the real dataset (or synthesize one) for visualization."""
    
    trial = None
    hand = hand_hint
    
    if use_real_data:
        X_all, Y_all, loaded = get_real_dataset()
        if loaded and len(X_all) > 0:
            # Pick a random trial
            idx = random.randint(0, len(X_all) - 1)
            trial = X_all[idx]
            hand = "right" if Y_all[idx] == 1 else "left"
    
    if trial is None:
        # Fallback to synthetic
        trial, hand = generate_synthetic_trial(hand=hand_hint)

    # Return a sample of channels for display (first 8 channels)
    n_display = 8
    waveforms  = trial[:n_display].tolist()

    return {
        "hand":      hand,
        "fs":        _fs,
        "n_channels": int(trial.shape[0]),
        "n_samples":  int(trial.shape[1]),
        "waveforms":  waveforms,   # (8, 350) list-of-lists
        "is_real_data": trial is not None
    }


# ─────────────────────────────────────────────────────────────────────────────
# PHASE 2 — BRAIN-TO-TEXT
# ─────────────────────────────────────────────────────────────────────────────

@app.post("/predict-text")
def predict_text(data: BrainInput):
    """Placeholder transformer inference for Phase 2."""
    words = ["hello", "world", "how", "are", "you"]
    return {
        "words":    words,
        "accuracy": 98.23,
        "cer":      21.53,
    }


@app.post("/generate-sentence")
def generate_sentence(data: TextInput):
    """LLM-based sentence correction via OpenRouter."""
    words  = data.words
    prompt = (
        "You are a brain-computer interface decoder.\n"
        "Fix errors and convert these words into a natural sentence:\n"
        f"{words}\n\nOutput only the corrected sentence."
    )

    try:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "model": "mistralai/mistral-7b-instruct",
                "messages": [{"role": "user", "content": prompt}],
                "temperature": 0.7,
            },
            timeout=15,
        )
        sentence = response.json()["choices"][0]["message"]["content"]
    except Exception:
        sentence = " ".join(words)

    return {"sentence": sentence}