from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import sys
import os

# Ensure the ai_models directory is accessible
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ai_models.fashion_classifier import get_fashion_model
from ai_models.style_recommender import get_style_recommendations
from ai_models.gender_classifier import predict_gender
from ai_models.skin_tone_classifier import predict_skin_tone

app = FastAPI(title="Aura AI Fashion API")

# Configure CORS to allow our Next.js frontend to communicate with this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Aura AI Fashion Backend!"}

@app.post("/api/analyze-image")
async def analyze_image(
    image: UploadFile = File(...),
    body_structure: str = None,
    skin_tone: str = None
):
    """
    Endpoint that accepts an image, optional skin_tone & body_structure,
    classifies the vibe & gender, and returns personalized fashion recommendations.
    """
    if not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File provided is not an image.")

    image_bytes = await image.read()
    
    # 1. Run inference using Deep Learning Model
    model = get_fashion_model()
    prediction_results = model.predict_vibe(image_bytes)
    
    if "error" in prediction_results:
        raise HTTPException(status_code=500, detail=prediction_results["error"])
        
    top_vibe = prediction_results["vibe"]
    confidence = prediction_results["confidence"]
    
    # 2. Run gender classification
    detected_gender = predict_gender(image_bytes)  # "Male" or "Female"
    
    # 3. Determine skin tone (Auto-detect if not provided or set to 'auto')
    if not skin_tone or skin_tone == "auto":
        detected_skin_tone = predict_skin_tone(image_bytes)  # "light", "medium", or "dark"
    else:
        detected_skin_tone = skin_tone.lower()
        
    # 4. Get styling recommendations personalized by skin tone & body structure
    recommendations = get_style_recommendations(
        vibe_label=top_vibe,
        skin_tone=detected_skin_tone,
        body_structure=body_structure
    )
    
    return {
        "status": "success",
        "analysis": {
            "predicted_vibe": top_vibe,
            "confidence_score": confidence,
            "predicted_gender": detected_gender,
            "predicted_skin_tone": detected_skin_tone,
            "body_structure": body_structure,
            "all_scores": prediction_results["all_scores"]
        },
        "recommendations": recommendations
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
