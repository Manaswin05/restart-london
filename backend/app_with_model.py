"""
RESTART London Fashion Recommender Backend with Trained Model
Uses custom trained model for fashion style prediction
"""

import base64
import io
import os
import json
import numpy as np
import cv2
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image
import tensorflow as tf

app = Flask(__name__)
CORS(app)

# Load trained model
MODEL_PATH = 'models/fashion_model_best.h5'
CLASS_INDICES_PATH = 'models/class_indices.json'

# Check if model exists
if os.path.exists(MODEL_PATH):
    print(f"Loading trained model from {MODEL_PATH}...")
    model = tf.keras.models.load_model(MODEL_PATH)
    
    # Load class indices
    with open(CLASS_INDICES_PATH, 'r') as f:
        class_indices = json.load(f)
    
    # Reverse mapping (index -> class name)
    idx_to_class = {v: k for k, v in class_indices.items()}
    print(f"Model loaded successfully! Classes: {list(class_indices.keys())}")
else:
    print("WARNING: No trained model found. Using fallback recommendations.")
    model = None
    idx_to_class = {}

# Load Haar cascade for face detection
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

# Fashion recommendations database
FASHION_DATABASE = {
    "Quiet_Luxury": {
        "palette_name": "Muted Neutrals & Ivory",
        "colors": ["#F5F5DC", "#E8E8E8", "#C8C8C8", "#8B8B8B", "#4A4A4A", "#2C2C2C"],
        "palette_desc": "Understated elegance with soft, refined tones",
        "outfits": [
            {
                "name": "The Boardroom",
                "items": ["Cashmere turtleneck in cream", "Wide-leg trousers in charcoal", "Leather loafers", "Structured tote in cognac", "Gold watch"],
                "occasion": "Professional meetings"
            },
            {
                "name": "Weekend Ease",
                "items": ["Oversized merino sweater", "Tailored jeans in dark wash", "White leather sneakers", "Cashmere scarf", "Minimal sunglasses"],
                "occasion": "Casual outings"
            },
            {
                "name": "Evening Refined",
                "items": ["Silk slip dress in champagne", "Tailored blazer", "Strappy heels", "Clutch in black", "Pearl earrings"],
                "occasion": "Dinner events"
            }
        ],
        "accessories": ["Leather tote", "Gold jewelry", "Cashmere scarf", "Designer sunglasses", "Silk pocket square"],
        "fabrics": ["Cashmere", "Silk", "Fine Merino Wool", "Italian Leather"],
        "personality": "Effortless sophistication that whispers rather than shouts."
    },
    "Dark_Academia": {
        "palette_name": "Rich Earth & Burgundy",
        "colors": ["#8B4513", "#654321", "#800020", "#2F4F4F", "#1C1C1C", "#F5F5DC"],
        "palette_desc": "Deep, intellectual tones inspired by classic libraries",
        "outfits": [
            {
                "name": "The Scholar",
                "items": ["Tweed blazer in brown", "Oxford shirt in cream", "Corduroy trousers", "Leather brogues", "Vintage watch"],
                "occasion": "Lectures and libraries"
            },
            {
                "name": "Autumn Walk",
                "items": ["Wool turtleneck in burgundy", "High-waisted trousers", "Chelsea boots", "Leather satchel", "Wool beret"],
                "occasion": "Weekend exploration"
            },
            {
                "name": "Evening Salon",
                "items": ["Velvet blazer in forest green", "Silk blouse", "Pleated midi skirt", "Oxford heels", "Antique brooch"],
                "occasion": "Cultural events"
            }
        ],
        "accessories": ["Leather satchel", "Vintage watch", "Wool beret", "Reading glasses", "Fountain pen"],
        "fabrics": ["Tweed", "Corduroy", "Wool", "Velvet"],
        "personality": "Intellectual elegance rooted in timeless literary charm."
    },
    # Add more styles as needed...
}


def decode_base64_image(base64_string: str) -> np.ndarray:
    """Decode a base64 image string to an OpenCV numpy array."""
    if "," in base64_string:
        base64_string = base64_string.split(",")[1]

    image_bytes = base64.b64decode(base64_string)
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    return cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)


def detect_face(image: np.ndarray) -> bool:
    """Detect if there's a face in the image."""
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    gray = cv2.equalizeHist(gray)
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(80, 80))
    return len(faces) > 0


def preprocess_image_for_model(image: np.ndarray) -> np.ndarray:
    """Preprocess image for model prediction."""
    # Resize to model input size
    img_resized = cv2.resize(image, (224, 224))
    
    # Convert BGR to RGB
    img_rgb = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)
    
    # Normalize
    img_array = np.array(img_rgb, dtype=np.float32)
    img_array = tf.keras.applications.resnet50.preprocess_input(img_array)
    
    # Add batch dimension
    img_batch = np.expand_dims(img_array, axis=0)
    
    return img_batch


def predict_fashion_style(image: np.ndarray) -> tuple:
    """Predict fashion style using trained model."""
    if model is None:
        # Fallback to random style if no model
        import random
        style = random.choice(list(FASHION_DATABASE.keys()))
        confidence = 0.75
        return style, confidence
    
    # Preprocess image
    img_batch = preprocess_image_for_model(image)
    
    # Predict
    predictions = model.predict(img_batch, verbose=0)
    
    # Get top prediction
    top_idx = np.argmax(predictions[0])
    confidence = float(predictions[0][top_idx])
    
    # Get class name
    style = idx_to_class.get(top_idx, "Contemporary_Classic")
    
    return style, confidence


def get_fashion_recommendations(style: str, confidence: float) -> dict:
    """Get fashion recommendations for predicted style."""
    
    # Get style data from database
    style_data = FASHION_DATABASE.get(style, FASHION_DATABASE["Quiet_Luxury"])
    
    # Format style name for display
    display_name = style.replace("_", " ")
    
    return {
        "type": display_name,
        "color": style_data["palette_name"],
        "reasoning": f"Based on your portrait, the {display_name} aesthetic suits your features. {style_data['palette_desc']}.",
        "seasonalPalette": {
            "season": display_name,
            "colors": style_data["colors"],
            "description": style_data["palette_desc"]
        },
        "outfitSuggestions": style_data["outfits"],
        "accessories": style_data["accessories"],
        "fabricRecommendations": style_data["fabrics"],
        "stylePersonality": style_data["personality"],
        "confidenceScore": int(confidence * 100)
    }


@app.route("/api/analyze-fashion", methods=["POST"])
def analyze_fashion():
    """Analyze uploaded image and return fashion recommendations."""
    try:
        data = request.get_json()
        if not data or "image" not in data:
            return jsonify({"error": "No image provided"}), 400

        # Decode image
        image = decode_base64_image(data["image"])
        print(f"[INFO] Image decoded: {image.shape}")

        # Detect face
        has_face = detect_face(image)
        if not has_face:
            return jsonify({
                "error": "No face detected. Please ensure your face is clearly visible."
            }), 400

        print(f"[INFO] Face detected successfully")

        # Predict fashion style using trained model
        style, confidence = predict_fashion_style(image)
        print(f"[INFO] Predicted style: {style} (confidence: {confidence:.2f})")

        # Get fashion recommendations
        recommendations = get_fashion_recommendations(style, confidence)

        response = {
            "success": True,
            **recommendations
        }

        return jsonify(response)

    except Exception as e:
        print(f"[ERROR] {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": f"Analysis failed: {str(e)}"}), 500


@app.route("/api/health", methods=["GET"])
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "ok",
        "service": "RESTART Fashion Analyzer",
        "model_loaded": model is not None,
        "opencv_version": cv2.__version__
    })


if __name__ == "__main__":
    print("=" * 60)
    print("RESTART London Fashion Analyzer Backend")
    print("=" * 60)
    print(f"Model Status: {'Loaded' if model else 'Not Found (using fallback)'}")
    print(f"OpenCV Version: {cv2.__version__}")
    print(f"API Endpoint: http://localhost:5000/api/analyze-fashion")
    print(f"Health Check: http://localhost:5000/api/health")
    print("=" * 60)
    app.run(host="0.0.0.0", port=5000, debug=True)
