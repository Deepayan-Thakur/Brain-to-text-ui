"""
EEG Preprocessing Utilities
Mirrors the preprocessing used during model training.
"""

import numpy as np
import scipy.io as sio
from scipy.signal import butter, filtfilt
import os

# ─────────────────────────────────────────
# CONSTANTS  (match training pipeline)
# ─────────────────────────────────────────
N_CHANNELS  = 118          # BCI-IVa dataset channels
FS_DEFAULT  = 100          # sampling frequency (Hz)
TRIAL_SECS  = 3.5          # trial duration
TRIAL_SAMP  = int(TRIAL_SECS * FS_DEFAULT)   # 350 samples

BANDS = {
    "delta": (1,  4),
    "theta": (4,  8),
    "mu":    (7, 13),
    "beta":  (13, 30),
}


# ─────────────────────────────────────────
# DATASET LOADING
# ─────────────────────────────────────────
def load_real_dataset():
    """Loads the actual data_set_IVa_al.mat dataset from the dataset folder."""
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    path = os.path.join(base_dir, "dataset", "data_set_IVa_al.mat")
    
    if not os.path.exists(path):
        raise FileNotFoundError(f"Dataset not found at {path}")

    mat = sio.loadmat(path, squeeze_me=True, struct_as_record=False)

    cnt = mat['cnt']
    nfo = mat['nfo']
    mrk = mat['mrk']

    fs = int(nfo.fs[0]) if isinstance(nfo.fs, np.ndarray) else int(nfo.fs)

    data = cnt.astype(np.float32)
    trial_len = int(TRIAL_SECS * fs)

    X, y = [], []
    # y=1 is Right, y=0 is Left (based on user's code: 1 if lab == 1 else 0)
    for pos, lab in zip(mrk.pos, mrk.y):
        if pos + trial_len <= data.shape[0]:
            seg = data[pos:pos + trial_len, :]
            X.append(seg.T) # shape: (n_channels, n_samples)
            y.append(1 if lab == 1 else 0)

    return np.array(X), np.array(y), fs


# ─────────────────────────────────────────
# FILTER
# ─────────────────────────────────────────
def butter_bandpass(data: np.ndarray, low: float, high: float,
                    fs: int, order: int = 4) -> np.ndarray:
    nyq = 0.5 * fs
    b, a = butter(order, [low / nyq, high / nyq], btype="band")
    return filtfilt(b, a, data, axis=-1)


# ─────────────────────────────────────────
# BANDPOWER FEATURES
# ─────────────────────────────────────────
def bandpower_features(trials: np.ndarray, fs: int) -> np.ndarray:
    feats = []

    for trial in trials:
        total_power  = 0
        band_powers  = {}

        for band, (lo, hi) in BANDS.items():
            filt             = butter_bandpass(trial, lo, hi, fs)
            power            = np.mean(filt ** 2, axis=-1)   # (n_channels,)
            band_powers[band] = power
            total_power      += power

        feat_trial = []
        for band in BANDS:
            p = np.maximum(band_powers[band], 1e-12)
            feat_trial.extend(np.log(p))                    # log power per channel
            feat_trial.extend(p / (total_power + 1e-12))   # relative power per channel

        feats.append(feat_trial)

    return np.array(feats, dtype=np.float32)


# ─────────────────────────────────────────
# CSP FEATURES  (using pre-trained W)
# ─────────────────────────────────────────
def csp_features(trials: np.ndarray, W: np.ndarray, fs: int) -> np.ndarray:
    feats = []
    for trial in trials:
        filt = butter_bandpass(trial, 7, 30, fs)   # mu + beta band
        proj = W.T @ filt                           # (2*n_components, n_samples)
        var  = np.maximum(np.var(proj, axis=1), 1e-12)
        feats.append(np.log(var / np.sum(var)))

    return np.array(feats, dtype=np.float32)


# ─────────────────────────────────────────
# COMBINED FEATURE VECTOR
# ─────────────────────────────────────────
def extract_features(trials: np.ndarray, W: np.ndarray, fs: int) -> np.ndarray:
    bp  = bandpower_features(trials, fs)
    csp = csp_features(trials, W, fs)
    return np.hstack([bp, csp])


# ─────────────────────────────────────────
# SYNTHETIC TRIAL GENERATOR  (fallback only)
# ─────────────────────────────────────────
def generate_synthetic_trial(hand: str = "random",
                              n_channels: int = N_CHANNELS,
                              fs: int = FS_DEFAULT) -> np.ndarray:
    n_samples   = int(TRIAL_SECS * fs)
    t           = np.linspace(0, TRIAL_SECS, n_samples)
    rng         = np.random.default_rng()

    trial = rng.standard_normal((n_channels, n_samples)).astype(np.float32)
    for ch in range(n_channels):
        freqs = np.fft.rfftfreq(n_samples, 1 / fs)
        fft   = np.fft.rfft(trial[ch])
        fft   = fft / np.where(freqs > 0, np.sqrt(freqs), 1.0)
        trial[ch] = np.fft.irfft(fft, n_samples).astype(np.float32)

    if hand == "random":
        hand = rng.choice(["left", "right"])

    mu_freq   = 10.0
    beta_freq = 20.0

    if hand == "right":
        suppress_ch  = slice(0, 59)
        enhance_ch   = slice(59, n_channels)
    else:
        suppress_ch  = slice(59, n_channels)
        enhance_ch   = slice(0, 59)

    amp_suppress = 0.15
    amp_enhance  = 2.5

    mu_wave   = amp_suppress * np.sin(2 * np.pi * mu_freq   * t).astype(np.float32)
    beta_wave = amp_suppress * np.sin(2 * np.pi * beta_freq * t).astype(np.float32)
    trial[suppress_ch] += mu_wave + beta_wave

    mu_wave_e   = amp_enhance * np.sin(2 * np.pi * mu_freq   * t).astype(np.float32)
    beta_wave_e = amp_enhance * np.sin(2 * np.pi * beta_freq * t).astype(np.float32)
    trial[enhance_ch] += mu_wave_e + beta_wave_e

    return trial, hand
