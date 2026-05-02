"""
RESTART London Fashion Recommender Backend
Simple dictionary-based recommendations (placeholder for trained model)
"""

import base64
import io
import os
import random
import cv2
import numpy as np
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from PIL import Image

app = Flask(__name__, static_folder='../dist', static_url_path='')
CORS(app)

# Load Haar cascade for face detection
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

# Fashion recommendations database
FASHION_RECOMMENDATIONS = [
    {
        "type": "Quiet Luxury",
        "color": "Muted Neutrals & Ivory",
        "reasoning": "Your features suit understated elegance. Soft, refined tones in cream, charcoal, and taupe create a sophisticated, timeless look that emphasizes quality over flash.",
        "seasonalPalette": {
            "season": "Soft Autumn",
            "colors": ["#F5F5DC", "#E8E8E8", "#C8C8C8", "#8B8B8B", "#4A4A4A", "#2C2C2C"],
            "description": "Understated elegance with soft, refined tones"
        },
        "outfitSuggestions": [
            {
                "name": "The Boardroom",
                "items": [
                    "Cashmere turtleneck in cream",
                    "Wide-leg trousers in charcoal",
                    "Leather loafers in cognac",
                    "Structured tote bag",
                    "Minimalist gold watch"
                ],
                "occasion": "Professional meetings and formal events"
            },
            {
                "name": "Weekend Ease",
                "items": [
                    "Oversized merino sweater in oatmeal",
                    "Tailored jeans in dark wash",
                    "White leather sneakers",
                    "Cashmere scarf",
                    "Minimal sunglasses"
                ],
                "occasion": "Casual outings and brunch"
            },
            {
                "name": "Evening Refined",
                "items": [
                    "Silk slip dress in champagne",
                    "Tailored blazer in navy",
                    "Strappy heels in nude",
                    "Clutch in black leather",
                    "Pearl drop earrings"
                ],
                "occasion": "Dinner dates and evening events"
            }
        ],
        "accessories": ["Leather tote", "Gold jewelry", "Cashmere scarf", "Designer sunglasses", "Silk pocket square"],
        "fabricRecommendations": ["Cashmere", "Silk", "Fine Merino Wool", "Italian Leather"],
        "stylePersonality": "Effortless sophistication that whispers rather than shouts.",
        "confidenceScore": 89
    },
    {
        "type": "Dark Academia",
        "color": "Rich Earth & Burgundy",
        "reasoning": "Your aesthetic aligns with intellectual elegance. Deep browns, burgundy, and forest green create a scholarly, literary-inspired look rooted in classic style.",
        "seasonalPalette": {
            "season": "Deep Autumn",
            "colors": ["#8B4513", "#654321", "#800020", "#2F4F4F", "#1C1C1C", "#F5F5DC"],
            "description": "Deep, intellectual tones inspired by classic libraries"
        },
        "outfitSuggestions": [
            {
                "name": "The Scholar",
                "items": [
                    "Tweed blazer in brown herringbone",
                    "Oxford shirt in cream",
                    "Corduroy trousers in olive",
                    "Leather brogues",
                    "Vintage leather watch"
                ],
                "occasion": "Lectures, libraries, and study sessions"
            },
            {
                "name": "Autumn Walk",
                "items": [
                    "Wool turtleneck in burgundy",
                    "High-waisted trousers in charcoal",
                    "Chelsea boots in brown leather",
                    "Leather satchel",
                    "Wool beret"
                ],
                "occasion": "Weekend exploration and café visits"
            },
            {
                "name": "Evening Salon",
                "items": [
                    "Velvet blazer in forest green",
                    "Silk blouse in ivory",
                    "Pleated midi skirt in brown",
                    "Oxford heels",
                    "Antique brooch"
                ],
                "occasion": "Cultural events and gallery openings"
            }
        ],
        "accessories": ["Leather satchel", "Vintage watch", "Wool beret", "Reading glasses", "Fountain pen"],
        "fabricRecommendations": ["Tweed", "Corduroy", "Wool", "Velvet"],
        "stylePersonality": "Intellectual elegance rooted in timeless literary charm.",
        "confidenceScore": 92
    },
    {
        "type": "Urban Techwear",
        "color": "Tactical Blacks & Neon",
        "reasoning": "Your style suits functional futurism. Black technical fabrics with strategic pops of neon create a modern, utility-focused aesthetic perfect for urban environments.",
        "seasonalPalette": {
            "season": "Cool Winter",
            "colors": ["#000000", "#1C1C1C", "#2F4F4F", "#00FF00", "#FF6600", "#FFFFFF"],
            "description": "Functional darks with strategic pops of color"
        },
        "outfitSuggestions": [
            {
                "name": "City Navigator",
                "items": [
                    "Technical jacket with multiple pockets",
                    "Cargo pants in black ripstop",
                    "High-top sneakers with reflective details",
                    "Crossbody utility bag",
                    "Smart watch"
                ],
                "occasion": "Urban commuting and daily wear"
            },
            {
                "name": "Night Mission",
                "items": [
                    "Waterproof shell jacket in black",
                    "Tapered tech pants with zippers",
                    "Trail running shoes",
                    "Modular backpack",
                    "LED accessories"
                ],
                "occasion": "Evening activities and night events"
            },
            {
                "name": "Minimal Function",
                "items": [
                    "Breathable base layer in charcoal",
                    "Convertible pants in black",
                    "Lightweight tactical boots",
                    "Compact messenger bag",
                    "Technical gloves"
                ],
                "occasion": "All-day wear and travel"
            }
        ],
        "accessories": ["Modular backpack", "Smart watch", "Technical gloves", "LED accessories", "Utility belt"],
        "fabricRecommendations": ["Gore-Tex", "Ripstop Nylon", "Technical Mesh", "Waterproof Canvas"],
        "stylePersonality": "Functional futurism designed for the modern city.",
        "confidenceScore": 87
    },
    {
        "type": "Neo-Romantic",
        "color": "Dusty Rose & Sage",
        "reasoning": "Your features complement soft, dreamy aesthetics. Dusty rose, sage green, and lavender create a vintage-inspired, romantic look with contemporary edge.",
        "seasonalPalette": {
            "season": "Soft Summer",
            "colors": ["#DDA0DD", "#C8A2C8", "#B0C4DE", "#8FBC8F", "#F5F5DC", "#696969"],
            "description": "Soft, dreamy hues with vintage charm"
        },
        "outfitSuggestions": [
            {
                "name": "Garden Party",
                "items": [
                    "Silk chiffon blouse in dusty rose",
                    "High-waisted midi skirt in sage",
                    "Mary Jane heels in cream",
                    "Vintage handbag",
                    "Pearl necklace"
                ],
                "occasion": "Daytime events and garden parties"
            },
            {
                "name": "Dreamy Afternoon",
                "items": [
                    "Lace-trimmed cardigan in lavender",
                    "Flowing dress in floral print",
                    "Ballet flats in blush",
                    "Woven basket bag",
                    "Silk hair ribbon"
                ],
                "occasion": "Casual outings and picnics"
            },
            {
                "name": "Evening Romance",
                "items": [
                    "Velvet dress in mauve",
                    "Embroidered shawl",
                    "Vintage heels",
                    "Beaded clutch",
                    "Cameo brooch"
                ],
                "occasion": "Romantic dinners and theater"
            }
        ],
        "accessories": ["Silk scarf", "Pearl jewelry", "Vintage handbag", "Lace gloves", "Floral brooch"],
        "fabricRecommendations": ["Silk Chiffon", "Lace", "Soft Cotton", "Velvet"],
        "stylePersonality": "Dreamy nostalgia with a contemporary edge.",
        "confidenceScore": 85
    },
    {
        "type": "Avant-Garde Minimalist",
        "color": "Monochrome Spectrum",
        "reasoning": "Your aesthetic suits architectural precision. Black, white, and shades of grey create a clean, fearless look with stark contrasts and geometric lines.",
        "seasonalPalette": {
            "season": "True Winter",
            "colors": ["#FFFFFF", "#E0E0E0", "#B0B0B0", "#808080", "#404040", "#000000"],
            "description": "Clean, architectural palette with stark contrasts"
        },
        "outfitSuggestions": [
            {
                "name": "The Statement",
                "items": [
                    "Oversized structured blazer in white",
                    "Slim trousers in black",
                    "Geometric leather shoes",
                    "Angular bag in grey",
                    "Statement ring"
                ],
                "occasion": "Art openings and fashion events"
            },
            {
                "name": "Urban Edge",
                "items": [
                    "Asymmetric tunic in charcoal",
                    "Wide-leg pants in black",
                    "Platform sneakers in white",
                    "Structured backpack",
                    "Minimalist watch"
                ],
                "occasion": "Daily wear and creative work"
            },
            {
                "name": "Evening Architecture",
                "items": [
                    "Sculptural dress in black",
                    "Geometric coat in grey",
                    "Architectural heels",
                    "Minimalist clutch",
                    "Bold earrings"
                ],
                "occasion": "Evening events and exhibitions"
            }
        ],
        "accessories": ["Geometric bag", "Statement ring", "Architectural sunglasses", "Minimalist watch", "Structured belt"],
        "fabricRecommendations": ["Structured Cotton", "Wool Crepe", "Technical Knit", "Leather"],
        "stylePersonality": "Architectural precision meets fearless simplicity.",
        "confidenceScore": 91
    }
]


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
    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.1,
        minNeighbors=5,
        minSize=(80, 80),
    )
    return len(faces) > 0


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

        # For now, randomly select one recommendation
        # TODO: Replace with trained model prediction
        recommendation = random.choice(FASHION_RECOMMENDATIONS)
        
        print(f"[INFO] Selected style: {recommendation['type']}")

        response = {
            "success": True,
            **recommendation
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
        "opencv_version": cv2.__version__,
        "mode": "dictionary-based (placeholder for trained model)"
    })


@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    """Serve React frontend."""
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')


if __name__ == "__main__":
    import sys
    # Force UTF-8 encoding for Windows
    if sys.platform == "win32":
        import io
        sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    
    # Get port from environment variable (Render sets this) or default to 5000
    port = int(os.environ.get('PORT', 5000))
    
    print("=" * 60)
    print("RESTART London Fashion Analyzer Backend")
    print("=" * 60)
    print(f"Mode: Dictionary-based recommendations")
    print(f"OpenCV Version: {cv2.__version__}")
    print(f"API Endpoint: http://localhost:{port}/api/analyze-fashion")
    print(f"Health Check: http://localhost:{port}/api/health")
    print("=" * 60)
    print("\n[INFO] Currently using random selection from 5 fashion styles")
    print("       Train your model and replace with app_with_model.py later")
    print("=" * 60)
    
    try:
        # Use debug=False in production (when PORT env var is set)
        is_production = 'PORT' in os.environ
        app.run(host="0.0.0.0", port=port, debug=not is_production)
    except Exception as e:
        print(f"\n[ERROR] Failed to start server: {e}")
        sys.exit(1)
