# RESTART London - Deployment Guide

## Vercel Deployment (Recommended)

Vercel supports both your React frontend AND Python backend in one deployment!

### Prerequisites
- GitHub account
- Vercel account (free tier is enough)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/restart-london.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect the configuration from `vercel.json`
5. Click "Deploy"

That's it! Vercel will:
- Build your React frontend
- Deploy Python serverless functions
- Give you a live URL like `https://restart-london.vercel.app`

### Step 3: Test Your Deployment

Visit your Vercel URL and test:
- Camera capture
- Photo upload
- Fashion analysis

### Configuration Files

- `vercel.json` - Vercel deployment configuration
- `api/analyze-fashion.py` - Serverless function for fashion analysis
- `api/health.py` - Health check endpoint
- `api/requirements.txt` - Python dependencies

### Environment Variables

No environment variables needed for the basic setup! The frontend automatically uses relative URLs that work in both development and production.

### Custom Domain (Optional)

1. Go to your Vercel project settings
2. Click "Domains"
3. Add your custom domain (e.g., `restartlondon.com`)
4. Follow DNS configuration instructions

---

## Alternative: Netlify + Render

If you prefer separate deployments:

### Frontend (Netlify)

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variable:
   - Key: `VITE_API_URL`
   - Value: Your Render backend URL (see below)
7. Deploy

### Backend (Render)

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Settings:
   - Name: `restart-london-backend`
   - Root Directory: `backend`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
5. Click "Create Web Service"
6. Copy the URL (e.g., `https://restart-london-backend.onrender.com`)
7. Go back to Netlify and update `VITE_API_URL` with this URL
8. Redeploy Netlify

---

## Local Development

```bash
# Install dependencies
npm install
pip install -r backend/requirements.txt

# Run both frontend and backend
npm run dev:all

# Or run separately
npm run dev              # Frontend only (port 3000)
npm run dev:backend      # Backend only (port 5000)
```

---

## Troubleshooting

### Vercel Deployment Issues

**Issue**: Python dependencies fail to install
- **Solution**: Check `api/requirements.txt` has correct versions
- Vercel supports Python 3.9+ by default

**Issue**: API endpoints return 404
- **Solution**: Ensure `vercel.json` routes are correct
- API files must be in `/api` folder

**Issue**: OpenCV errors
- **Solution**: Use `opencv-python-headless` (no GUI dependencies)

### Camera Issues

**Issue**: Camera doesn't work on deployed site
- **Solution**: Ensure your domain uses HTTPS (Vercel provides this automatically)
- Browsers require HTTPS for camera access (except localhost)

**Issue**: "Camera permission denied"
- **Solution**: User must allow camera access in browser settings
- Check browser console for specific error messages

---

## Performance Notes

### Vercel Serverless Functions
- **Cold start**: First request may take 2-3 seconds
- **Warm requests**: Subsequent requests are fast (<500ms)
- **Free tier limits**: 100GB bandwidth, 100 hours execution time/month

### Optimization Tips
1. Keep images under 5MB for faster upload
2. Use WebP format for better compression
3. Consider adding a loading state for cold starts

---

## Future: ML Model Deployment

When you train your custom model:

1. Train model locally: `python backend/train_model.py`
2. Upload `fashion_model.h5` to cloud storage (AWS S3, Google Cloud Storage)
3. Update `api/analyze-fashion.py` to download and load the model
4. Redeploy to Vercel

Note: Large ML models (>50MB) may require a different approach:
- Use Vercel Edge Functions with smaller models
- Or deploy backend to Railway/Render for full model support

---

## Support

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Render Docs: https://render.com/docs

For project-specific issues, check the browser console and Vercel function logs.
