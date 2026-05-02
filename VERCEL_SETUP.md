# Vercel Deployment - Quick Setup Guide

## ✅ What's Been Set Up

Your project is now **100% ready for Vercel deployment**! Here's what was configured:

### 1. Vercel Configuration (`vercel.json`)
- Builds React frontend as static site
- Deploys Python backend as serverless functions
- Routes API calls to `/api/*` endpoints

### 2. Serverless Functions (`/api` folder)
- `api/analyze-fashion.py` - Main fashion analysis endpoint
- `api/health.py` - Health check endpoint
- `api/requirements.txt` - Python dependencies (OpenCV, NumPy, Pillow)

### 3. Frontend Updates
- API calls now use environment-aware URLs
- Works in both local dev and production
- No hardcoded localhost URLs

### 4. Documentation
- `DEPLOYMENT.md` - Complete deployment guide
- `README.md` - Updated with deployment info
- This file - Quick Vercel setup

---

## 🚀 Deploy to Vercel (3 Steps)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for Vercel deployment"

# Create GitHub repo and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/restart-london.git
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to **https://vercel.com**
2. Sign in with GitHub
3. Click **"Add New Project"**
4. Select your `restart-london` repository
5. Vercel will auto-detect settings from `vercel.json`
6. Click **"Deploy"**

### Step 3: Test Your Site

Vercel will give you a URL like: `https://restart-london.vercel.app`

Test these features:
- ✅ Homepage loads
- ✅ Camera capture works (requires HTTPS - Vercel provides this)
- ✅ Photo upload works
- ✅ Fashion analysis returns results
- ✅ All pages navigate correctly

---

## 🔧 How It Works

### Local Development
```bash
npm run dev:all
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- API calls go to `/api/*` → proxied to Flask backend

### Production (Vercel)
- Frontend: Static React app served from CDN
- Backend: Python serverless functions at `/api/*`
- API calls go to `/api/*` → Vercel serverless functions
- **Same code, different infrastructure!**

---

## 📊 Vercel Free Tier Limits

Perfect for your project:
- ✅ **100GB bandwidth/month** - Plenty for image uploads
- ✅ **100 hours serverless execution/month** - ~12,000 analyses
- ✅ **Unlimited deployments** - Every git push auto-deploys
- ✅ **Free SSL/HTTPS** - Required for camera access
- ✅ **Global CDN** - Fast worldwide

---

## 🎯 Key Differences: Local vs Production

| Feature | Local Dev | Vercel Production |
|---------|-----------|-------------------|
| Frontend | Vite dev server | Static build |
| Backend | Flask server | Serverless functions |
| API URL | `http://localhost:5000` | Same domain `/api` |
| Camera | Works on localhost | Requires HTTPS ✅ |
| Cold Start | Instant | 2-3 seconds first request |
| Warm Requests | Fast | Very fast (<500ms) |

---

## 🐛 Troubleshooting

### "Build failed" on Vercel
- Check Vercel build logs
- Ensure `package.json` has correct scripts
- Verify `api/requirements.txt` has valid Python packages

### API returns 404
- Check `vercel.json` routes configuration
- Ensure API files are in `/api` folder
- Check Vercel function logs

### Camera doesn't work
- Vercel provides HTTPS automatically ✅
- User must grant camera permission
- Check browser console for errors

### Slow first request (cold start)
- Normal for serverless functions
- First request: 2-3 seconds
- Subsequent requests: <500ms
- Consider adding loading message

---

## 🔮 Future: ML Model Deployment

When you train your custom model:

### Option 1: Small Model (<50MB)
1. Train model: `python backend/train_model.py`
2. Upload `fashion_model.h5` to Vercel
3. Update `api/analyze-fashion.py` to load model
4. Redeploy

### Option 2: Large Model (>50MB)
1. Upload model to cloud storage (AWS S3, Google Cloud Storage)
2. Download model in serverless function on cold start
3. Cache in `/tmp` directory
4. Redeploy

### Option 3: Dedicated Backend
If model is too large for serverless:
- Deploy backend to Railway or Render
- Update frontend to call external API
- Keep frontend on Vercel

---

## 📝 Environment Variables (Optional)

Vercel dashboard → Project Settings → Environment Variables

Currently not needed, but you can add:
- `VITE_API_URL` - Override API URL (for external backend)
- `PYTHON_VERSION` - Specify Python version (default: 3.9)

---

## 🎉 That's It!

Your project is ready to deploy. Just push to GitHub and import to Vercel!

**Questions?**
- Vercel Docs: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord
- Check `DEPLOYMENT.md` for more details
