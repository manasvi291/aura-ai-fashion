import io
import os
import numpy as np
from PIL import Image

# Suppress heavy TensorFlow logging
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3' 

import tensorflow as tf
from keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input, decode_predictions

class FashionVibeClassifierReal:
    def __init__(self):
        print("Loading Real Deep Learning Model: TensorFlow MobileNetV2...")
        # Load pre-trained MobileNetV2
        self.model = MobileNetV2(weights='imagenet')

    def translate_to_vibe(self, imagenet_label: str):
        """
        Translates raw standard object detections from ImageNet into Aura Vibes.
        """
        label = imagenet_label.lower()
        
        # Gen-Z Streetwear mapping
        if any(word in label for word in ['jean', 'jersey', 't-shirt', 'sneaker', 'sweat', 'running_shoe']):
            return "Gen-Z Streetwear vibe"
            
        # Formal Chic mapping
        elif any(word in label for word in ['suit', 'tie', 'trench', 'Loafer', 'oxford']):
            return "Formal Business attire"
            
        # Athleisure mapping
        elif any(word in label for word in ['backpack', 'swimming_trunks', 'sunglasses']):
            return "Athleisure sporty look"
            
        # Traditional/Vintage mapping
        elif any(word in label for word in ['cloak', 'gown', 'abaya', 'kimono', 'poncho', 'sarong']):
            return "Traditional Indian wear"
            
        # Fallback default vibe if we detect clothing that is ambiguous
        return "Y2K Vintage fashion"

    def predict_vibe(self, image_bytes: bytes):
        """
        Takes image bytes, pre-processes for MobileNet, runs Deep Learning inference,
        and translates the top class into an Aura Fashion Vibe.
        """
        try:
            # 1. Preprocessing image for MobileNetV2 (Requires 224x224 RGB)
            image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
            image = image.resize((224, 224))
            
            # Convert PIL image to numpy array
            x = np.array(image)
            x = np.expand_dims(x, axis=0)
            x = preprocess_input(x)
            
            # 2. Run Deep Learning Inference
            preds = self.model.predict(x)
            
            # 3. Decode predictions back to readable labels
            results = decode_predictions(preds, top=3)[0]
            
            top_imagenet_id, top_label, top_score = results[0]
            confidence = round(float(top_score) * 100, 2)
            
            # 4. Translate raw ML label to Aura Vibe
            predicted_vibe = self.translate_to_vibe(top_label)
            
            print(f"Deep Learning Raw Prediction: {top_label} ({confidence}%) -> Mapped to: {predicted_vibe}")

            # Return the same format Next.js expects
            return {
                "vibe": predicted_vibe,
                "confidence": confidence,
                "all_scores": [
                    {"label": f"Raw DL Class: {label}", "score": float(score)} 
                    for (_, label, score) in results
                ]
            }
            
        except Exception as e:
            print(f"Error classifying image: {e}")
            return {"error": str(e)}

# Reusable instance for FastAPI
fashion_model = None

def get_fashion_model():
    global fashion_model
    if fashion_model is None:
        fashion_model = FashionVibeClassifierReal()
    return fashion_model
