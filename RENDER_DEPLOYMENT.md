# Deploy to Render (Full-Stack, Like That Site!)

This is the **easiest way** to deploy your project - exactly like the site you showed me!

## 🎯 How It Works

Render runs your **entire app on one server**:
- Flask backend serves the API (`/api/*`)
- Flask also serves your React frontend (all other routes)
- Works **exactly like** `npm run dev:all` but in production
- **No cold starts** - server is always ready!

---

## 🚀 Deploy in 3 Steps

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Ready for Render deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/restart-london.git
git push -u origin main
```

### Step 2: Create Render Account

1. Go to **https://render.com**
2. Sign up with GitHub (free)
3. Authorize Render to access your repositories

### Step 3: Deploy

#### Option A: Using Blueprint (Recommended)

1. Click **"New +"** → **"Blueprint"**
2. Connect your `restart-london` repository
3. Render will detect `render.yaml` automatically
4. Click **"Apply"**
5. Wait 5-10 minutes for build
6. Done! You'll get a URL like: `https://restart-london.onrender.com`

#### Option B: Manual Setup

1. Click **"New +"** → **"Web Service"**
2. Connect your `restart-london` repository
3. Configure:
   - **Name:** `restart-london`
   - **Region:** Oregon (or closest to you)
   - **Branch:** `main`
   - **Root Directory:** Leave empty
   - **Environment:** `Python 3`
   - **Build Command:**
     ```bash
     pip install -r backend/requirements.txt && npm install && npm run build
     ```
   - **Start Command:**
     ```bash
     python backend/app.py
     ```
   - **Plan:** Free
4. Click **"Create Web Service"**
5. Wait 5-10 minutes for build
6. Done!

---

## 📊 What Happens During Deployment

```
1. Render clones your GitHub repo
2. Installs Python dependencies (Flask, OpenCV, etc.)
3. Installs Node dependencies (React, Vite, etc.)
4. Builds React frontend → creates /dist folder
5. Starts Flask server
6. Flask serves:
   - /api/* → Backend API
   - /* → React frontend from /dist
```

---

## ✅ What's Been Set Up

1. **`render.yaml`** - Render configuration (auto-detected)
2. **`backend/app.py`** - Updated to serve React frontend
3. **Build commands** - Installs everything and builds frontend
4. **Start command** - Runs Flask server on port 5000

---

## 🆚 Render vs Vercel

| Feature | Render | Vercel |
|---------|--------|--------|
| **Architecture** | Full server (like local) | Serverless functions |
| **Cold Starts** | ❌ None | ✅ 2-3 seconds |
| **Free Tier** | 750 hours/month | Unlimited |
| **Sleep After** | 15 min inactivity | Never |
| **Wake Up Time** | 30-60 seconds | Instant |
| **Best For** | Full-stack apps | Static + API |
| **Like That Site?** | ✅ Yes! | ❌ Different |

---

## 🎯 Render Free Tier Details

- **750 hours/month** - Enough for one app running 24/7
- **Sleeps after 15 min** of no traffic
- **Wakes up in 30-60 sec** when someone visits
- **512 MB RAM** - Enough for your app
- **Free SSL/HTTPS** - Camera works!
- **Auto-deploys** - Every git push = new deployment

---

## 🔧 How to Keep It Awake (Optional)

Free tier sleeps after 15 minutes. To keep it awake:

### Option 1: Paid Plan ($7/month)
- Never sleeps
- More RAM and CPU
- Faster builds

### Option 2: Ping Service (Free)
Use a service like **UptimeRobot** or **Cron-job.org**:
1. Sign up for free
2. Add your Render URL
3. Ping every 10 minutes
4. Keeps your app awake!

### Option 3: Accept the Sleep
- First visitor waits 30-60 seconds
- Then fast for everyone else
- Good enough for portfolio/demo sites

---

## 🐛 Troubleshooting

### Build Failed

**Check build logs** in Render dashboard:

Common issues:
- **Python version:** Render uses Python 3.7 by default
  - Fix: Add `PYTHON_VERSION=3.11.0` in environment variables
- **Node version:** Render uses Node 14 by default
  - Fix: Add `NODE_VERSION=18.17.0` in environment variables
- **Missing dependencies:** Check `backend/requirements.txt` and `package.json`

### App Crashes After Deploy

**Check logs** in Render dashboard:

Common issues:
- **Port binding:** Render sets `PORT` env variable
  - Fix: Update `app.py` to use `os.environ.get('PORT', 5000)`
- **Missing files:** Ensure `dist/` folder is created during build
- **OpenCV errors:** Use `opencv-python-headless` (already set)

### Camera Doesn't Work

- Render provides HTTPS automatically ✅
- User must grant camera permission
- Check browser console for errors

### Slow First Load After Sleep

- Normal for free tier
- App sleeps after 15 min inactivity
- Wakes up in 30-60 seconds
- Consider paid plan or ping service

---

## 🔄 Update Your Deployed App

```bash
# Make changes to your code
git add .
git commit -m "Update fashion recommendations"
git push

# Render auto-deploys! ✅
# Check dashboard for build progress
```

---

## 📝 Environment Variables (Optional)

Render dashboard → Your Service → Environment

Add if needed:
- `PYTHON_VERSION` → `3.11.0`
- `NODE_VERSION` → `18.17.0`
- `PORT` → Auto-set by Render (don't change)

---

## 🎉 That's It!

Your app will work **exactly like** the site you showed me:
- ✅ Full-stack deployment
- ✅ One server, one URL
- ✅ No cold starts (except after sleep)
- ✅ Works like local development
- ✅ Free tier available

---

## 🔮 Next Steps

1. **Deploy to Render** (follow steps above)
2. **Test your live site**
3. **Share the URL** with others
4. **Train your ML model** (see `ML_MODEL_SUMMARY.md`)
5. **Upgrade to paid plan** if you need 24/7 uptime

---

## 📚 Resources

- Render Docs: https://render.com/docs
- Render Community: https://community.render.com
- Python on Render: https://render.com/docs/deploy-flask
- React on Render: https://render.com/docs/deploy-create-react-app

---

## 💡 Pro Tips

1. **Custom Domain:** Add your own domain in Render dashboard (free)
2. **Auto-Deploy:** Disable in settings if you want manual deploys
3. **Preview Deploys:** Enable to test PRs before merging
4. **Logs:** Check logs in dashboard for debugging
5. **Metrics:** Monitor CPU, RAM, and bandwidth usage

---

## ❓ Questions?

- Check Render dashboard logs first
- Search Render community forum
- Check this guide's troubleshooting section
- Review `DEPLOYMENT.md` for more options
