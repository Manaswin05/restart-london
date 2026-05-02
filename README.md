# RESTART London

Fashion brand platform with AI-powered style recommendations.

## 🚀 Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   pip install -r backend/requirements.txt
   ```

2. **Run both frontend and backend:**
   ```bash
   npm run dev:all
   ```

3. **Open in browser:**
   - Go to **http://localhost:3000**

## 🌐 Deploy to Production

### Option 1: Render (Recommended - Like a Full Server) 🔥

**Best for:** Full-stack apps that work exactly like local development

```bash
# 1. Push to GitHub
git push

# 2. Go to render.com and import your repo
# 3. Click "Deploy" - Done!
```

✅ No cold starts  
✅ Works like `npm run dev:all`  
✅ Free tier: 750 hours/month  
✅ Sleeps after 15 min (wakes in 30-60 sec)

**See:** `RENDER_DEPLOYMENT.md` for detailed guide

### Option 2: Vercel (Serverless Functions)

**Best for:** Auto-scaling, global CDN, instant wake-up

```bash
# 1. Push to GitHub
git push

# 2. Go to vercel.com and import your repo
# 3. Click "Deploy" - Done!
```

✅ Global CDN  
✅ Unlimited bandwidth  
✅ Never sleeps  
⚠️ Cold starts (2-3 sec first request)

**See:** `VERCEL_SETUP.md` for detailed guide

## Features

- **AI Stylist** — Upload a photo and get personalized fashion recommendations based on your features and colouring
- **Color Palette Analysis** — Discover your seasonal color type and perfect color spectrum
- **Outfit Suggestions** — Get 3 complete outfit recommendations for different occasions
- **Fashion Archetype** — Learn your unique fashion personality (Quiet Luxury, Dark Academia, Urban Techwear, etc.)
- **Brand Showcase** — Explore RESTART London's portfolio of fashion brands
- **Internship Program** — Join the March 2026 cohort

## Tech Stack

**Frontend:**
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion

**Backend:**
- Python + Flask (local dev)
- OpenCV for face detection
- Vercel Serverless Functions (production)

**AI/ML:**
- Dictionary-based recommendations (current)
- Custom ML model training available (see `ML_MODEL_SUMMARY.md`)

## Project Structure

```
restart-london/
├── src/                    # React frontend
│   ├── components/         # UI components
│   ├── pages/             # Page components
│   └── services/          # API services
├── backend/               # Flask backend (local dev)
│   ├── app.py            # Main backend server
│   ├── train_model.py    # ML model training
│   └── requirements.txt  # Python dependencies
├── api/                   # Vercel serverless functions
│   ├── analyze-fashion.py # Fashion analysis endpoint
│   └── health.py         # Health check endpoint
└── vercel.json           # Vercel deployment config
```

## Available Scripts

```bash
npm run dev              # Frontend only (port 3000)
npm run dev:backend      # Backend only (port 5000)
npm run dev:all          # Both frontend + backend
npm run build            # Build for production
```

## Troubleshooting

### Camera Issues
If the camera light turns on but you don't see video:
1. Check browser console (F12) for errors
2. Grant camera permissions when prompted
3. Refresh the page
4. Try uploading a photo instead

### Backend Connection Issues
If you see "Cannot connect to analysis server":
1. Make sure backend is running: `npm run dev:backend`
2. Or use `npm run dev:all` to run both together
3. Check that port 5000 is not in use

### Deployment Issues
- Camera requires HTTPS (Vercel provides this automatically)
- Check Vercel function logs for backend errors
- See `DEPLOYMENT.md` for detailed troubleshooting

## Training Your Own Model

Want to train a custom fashion classification model?

1. See `ML_MODEL_SUMMARY.md` for overview
2. Follow `backend/TRAINING_GUIDE.md` for dataset sources
3. Run `python backend/train_model.py` to train
4. Replace `backend/app.py` with `backend/app_with_model.py`

Minimum requirements:
- 200 images per fashion style
- 2,000 total images for 10 styles
- 2-4 hours training time on CPU

---

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>
