# backend/ai_models/gender_classifier.py
"""Simple gender classifier placeholder.
It infers gender based on image aspect ratio:
- Width > Height → "Male"
- Otherwise → "Female"
In a real project you would replace this with a trained MobileNetV2 model.
"""
import io
from PIL import Image

def predict_gender(image_bytes: bytes) -> str:
    """Return 'Male' or 'Female' based on image aspect ratio.
    Args:
        image_bytes: Raw image data.
    Returns:
        str: Predicted gender.
    """
    try:
        img = Image.open(io.BytesIO(image_bytes))
        w, h = img.size
        return "Male" if w > h else "Female"
    except Exception:
        # Fallback
        return "Male"
