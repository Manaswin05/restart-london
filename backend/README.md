# RESTART Fashion Analyzer Backend

Python backend using OpenCV for face detection and fashion recommendations.

## Setup

1. **Install Python dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Run the backend:**
   ```bash
   python app.py
   ```

   The server will start on http://localhost:5000

## How It Works

1. **Face Detection** - Uses OpenCV Haar Cascade to detect faces in uploaded photos
2. **Fashion Recommendations** - Returns curated fashion archetypes, color palettes, and outfit suggestions
3. **No Gemini API needed** - Works completely offline with OpenCV

## API Endpoints

- `POST /api/analyze-fashion` - Upload image and get fashion recommendations
- `GET /api/health` - Health check

## Running Both Frontend & Backend

In separate terminals:

**Terminal 1 (Frontend):**
```bash
npm run dev
```

**Terminal 2 (Backend):**
```bash
npm run dev:backend
```

Then visit http://localhost:3000/ai-stylist
