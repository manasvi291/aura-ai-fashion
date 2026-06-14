# 👗 Aura AI Fashion

### Your Personal AI Stylist for the Digital Wardrobe

Aura AI Fashion is a full-stack AI-powered fashion assistant that transforms any inspirational image into a personalized, actionable style guide - complete with outfit vibe analysis, color recommendations, skin-tone compatibility and direct shopping links to Indian e-commerce platforms (Myntra & Ajio).

---

## ✨ Features

- **Style/Vibe Classification** - Detects fashion category (Streetwear, Formal Business, Athleisure, Traditional Indian, Y2K Vintage) using a deep learning model
- **Color Analysis** - Extracts the dominant color from an outfit and maps it to a human-readable color name
- **Skin Tone Estimation** - Samples the uploaded image to classify skin tone (Fair, Medium, Tan, Deep) for compatibility-aware suggestions
- **Smart Recommendations** - Suggests complementary colors and accessories based on gender and detected style
- **Precision Shopping Links** - Auto-generates direct search links to Myntra and Ajio based on the analysis
- **Responsive UI** - Clean, modern interface built with Next.js and Tailwind CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14, React, TypeScript, Tailwind CSS, Lucide Icons |
| **Backend** | FastAPI, Uvicorn |
| **AI / ML** | TensorFlow, Keras, MobileNetV2 (pre-trained on ImageNet) |
| **Image Processing** | Pillow (PIL) |
| **Connectivity** | REST API |

---

## ⚙️ How It Works

1. **Upload** - User uploads a fashion photo via the Style Analyzer page
2. **Preprocessing** - Image is resized and normalized to 224×224 px for MobileNetV2
3. **Vibe Classification** - MobileNetV2 predicts the style category via a custom label-mapping layer
4. **Color Extraction** - PIL extracts the dominant hex color and resolves it to a color name
5. **Skin Tone Analysis** - Central pixel sampling estimates skin tone compatibility
6. **Recommendations** - A logic-based suggestion engine returns complementary colors, accessories, and styling tips
7. **Shopping Links** - Precision search URLs are generated for Myntra and Ajio
8. **Results Display** - Frontend renders a complete, visually rich analysis card

---

## 📁 Project Structure

```
Aura AI Fashion/
├── backend/
│   ├── ai_models/        # MobileNetV2 + custom mapping logic
│   ├── main.py            # FastAPI app entry point
│   └── requirements.txt   # Python dependencies
└── frontend/
    ├── src/                # Next.js app source
    └── public/             # Static assets
```

---

## 🚀 Getting Started

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

---

## 🔮 Future Scope

- Virtual Try-On feature
- AI-powered Wardrobe Management
- Sustainability Index for outfit choices

---

## 📚 References

- [TensorFlow MobileNetV2 Documentation](https://www.tensorflow.org/api_docs/python/tf/keras/applications/MobileNetV2)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Pillow (PIL) Documentation](https://pillow.readthedocs.io/en/stable/)
