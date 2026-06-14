"""skin_tone_classifier.py

Simple utility that classifies skin tone into three broad categories (light, medium, dark) based on the average hue
of the image in HSV colour space. This is a lightweight approximation suitable for a demo.

Functions:
* `predict_skin_tone(image_bytes: bytes) -> str` – returns one of "light", "medium", "dark".
"""

import io
from PIL import Image
import numpy as np

def _average_hue(image_bytes: bytes) -> float:
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    arr = np.array(img) / 255.0  # scale to [0,1]
    # Convert RGB to HSV
    maxc = arr.max(axis=2)
    minc = arr.min(axis=2)
    delta = maxc - minc
    hue = np.zeros_like(maxc)
    mask = delta != 0
    # Red is max
    idx = (maxc == arr[:, :, 0]) & mask
    hue[idx] = ((arr[:, :, 1] - arr[:, :, 2]) / delta)[idx] % 6
    # Green is max
    idx = (maxc == arr[:, :, 1]) & mask
    hue[idx] = ((arr[:, :, 2] - arr[:, :, 0]) / delta)[idx] + 2
    # Blue is max
    idx = (maxc == arr[:, :, 2]) & mask
    hue[idx] = ((arr[:, :, 0] - arr[:, :, 1]) / delta)[idx] + 4
    hue = hue / 6  # normalise to [0,1]
    return hue.mean()

def predict_skin_tone(image_bytes: bytes) -> str:
    """Return a coarse skin‑tone label.

    The average hue is divided into three buckets:
    * hue < 0.1 → "light"
    * 0.1 ≤ hue < 0.25 → "medium"
    * hue ≥ 0.25 → "dark"
    """
    hue = _average_hue(image_bytes)
    if hue < 0.1:
        return "light"
    if hue < 0.25:
        return "medium"
    return "dark"
