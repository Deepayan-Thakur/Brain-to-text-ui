"""
BCI Model Inference Wrapper
Loads bci_model.pkl and exposes a clean predict() API.
"""

import os
import numpy as np
import joblib

from utils.preprocess import (
    extract_features,
    generate_synthetic_trial,
    N_CHANNELS,
    FS_DEFAULT,
)


# ─────────────────────────────────────────
# PATHS
# ─────────────────────────────────────────
_DIR   = os.path.dirname(os.path.abspath(__file__))
# Model lives at: backend/models/bci_model.pkl
# __file__ is: backend/utils/inference.py  → go up one level to backend/
_MODEL = os.path.join(_DIR, "..", "models", "bci_model.pkl")
_MODEL = os.path.normpath(_MODEL)


# ─────────────────────────────────────────
# LOAD
# ─────────────────────────────────────────
def load_bci_bundle():
    """Load the serialised sklearn bundle produced by the training script."""
    print(f"DEBUG: Attempting to load model from: {os.path.abspath(_MODEL)}")
    if not os.path.exists(_MODEL):
        print(f"ERROR: Model file NOT found at {_MODEL}")
    bundle = joblib.load(_MODEL)
    return (
        bundle["model"],
        bundle["scaler"],
        bundle["csp_W"],
        int(bundle["fs"]),
    )


# ─────────────────────────────────────────
# PREDICT
# ─────────────────────────────────────────
LABEL_MAP = {0: "Left Hand", 1: "Right Hand"}

def predict_trial(model, scaler, W, fs,
                  trial: np.ndarray | None = None,
                  hand_hint: str = "random"):
    """Run the full pipeline on a single EEG trial and return a prediction dict.

    Args:
        model      : trained sklearn classifier
        scaler     : fitted StandardScaler
        W          : CSP spatial filter matrix
        fs         : sampling frequency
        trial      : (n_channels, n_samples) or None → generate synthetic
        hand_hint  : "left" | "right" | "random"  (only used for synthetic)

    Returns:
        dict with keys: prediction, confidence, label, channel_powers
    """

    # Generate synthetic demo trial if no real signal is provided
    if trial is None:
        trial, actual_hand = generate_synthetic_trial(hand=hand_hint)
    else:
        trial       = np.asarray(trial, dtype=np.float32)
        actual_hand = None

    # ── Feature extraction ──────────────────────────────────
    X = extract_features(trial[np.newaxis, ...], W, fs)   # (1, n_features)
    X = scaler.transform(X)

    # ── Predict ─────────────────────────────────────────────
    pred       = model.predict(X)[0]
    proba      = model.predict_proba(X)[0]   # [P(left), P(right)]
    confidence = float(proba[pred])

    # ── Channel band-powers (for visualisation) ─────────────
    from utils.preprocess import butter_bandpass
    mu_power   = np.mean(
        butter_bandpass(trial, 7, 13, fs) ** 2, axis=-1
    ).tolist()
    beta_power = np.mean(
        butter_bandpass(trial, 13, 30, fs) ** 2, axis=-1
    ).tolist()

    return {
        "prediction":    int(pred),
        "label":         LABEL_MAP[int(pred)],
        "confidence":    round(confidence * 100, 2),
        "proba_left":    round(float(proba[0]) * 100, 2),
        "proba_right":   round(float(proba[1]) * 100, 2),
        "actual_hand":   actual_hand,
        "mu_power":      mu_power,
        "beta_power":    beta_power,
        "n_channels":    int(trial.shape[0]),
        "n_samples":     int(trial.shape[1]),
        "fs":            int(fs),
    }
