# Ages a voice: argv is <in.wav> <out.wav> <depth>, where depth is the wavering of the pitch in cents (36 is an old woman
# who can still be understood; 50 is very old). The loudness wavers with it. Run by doc.js with the venv in
# ~/ai-models/vieneu. No breath noise is added: the user heard it as a crackle.
import sys

import numpy as np
import soundfile as sf
from scipy.interpolate import CubicSpline
from scipy.signal import butter, sosfilt

RATE_HZ = 5.2
LOUDNESS_PER_CENT = 0.28 / 36


def wander(n, sr, steps_per_second, rng):
    knots = np.arange(0, n + sr, sr // steps_per_second)
    curve = np.interp(np.arange(n), knots, rng.standard_normal(len(knots)))
    return curve / (np.std(curve) + 1e-9)


def tremor(n, sr, rng):
    rate = RATE_HZ * (1 + 0.12 * wander(n, sr, 3, rng))
    depth = np.clip(1 + 0.35 * wander(n, sr, 2, rng), 0.2, 1.8)
    return np.sin(2 * np.pi * np.cumsum(rate) / sr) * depth


def age(voice, sr, cents):
    n = len(voice)
    # seeded by the length, so a rerun gives the same take and two lines do not waver alike
    shake = tremor(n, sr, np.random.default_rng(n))
    position = np.cumsum(2 ** (cents * shake / 1200))
    position *= (n - 1) / position[-1]
    out = CubicSpline(np.arange(n), voice)(position)
    out *= 1 - cents * LOUDNESS_PER_CENT * np.clip(0.5 + 0.5 * np.roll(shake, sr // 40), 0, 1.5)
    out = sosfilt(butter(1, 5200, fs=sr, output="sos"), out)
    out = sosfilt(butter(2, 130, "high", fs=sr, output="sos"), out)
    out *= np.sqrt(np.mean(voice**2) / (np.mean(out**2) + 1e-12))
    return out * min(1, 0.98 / (np.abs(out).max() + 1e-9))


source, target, cents = sys.argv[1], sys.argv[2], float(sys.argv[3])
voice, sr = sf.read(source)
if voice.ndim > 1:
    voice = voice.mean(axis=1)
sf.write(target, age(voice, sr, cents), sr)
