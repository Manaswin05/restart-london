# REFRESH

AI-powered fashion platform delivering personalized style recommendations, color analysis, and outfit curation.

---

## ✨ Features

### 👗 AI Stylist

Upload a photo and receive personalized fashion recommendations tailored to your facial features, undertones, and overall aesthetic.

### 🎨 Seasonal Color Analysis

Discover your ideal color palette, seasonal color profile, and shades that complement your complexion best.

### 🧥 Smart Outfit Recommendations

Generate complete outfit combinations for:

* Casual wear
* Business / formal
* Evening & social occasions

### 🧠 Fashion Archetype Detection

Identify your unique style identity:

* Quiet Luxury
* Dark Academia
* Urban Techwear
* Minimalist
* Streetwear
* And more

### 🏷️ Brand Discovery

Explore curated fashion brands and collections from the REFRESH ecosystem.

---

# 🚀 Quick Start

## Prerequisites

Make sure you have installed:

* Node.js 18+
* Python 3.10+
* npm or yarn

---

## 📦 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Manaswin05/restart-london.git
cd restart-london
```

### 2. Install dependencies

```bash
npm install
pip install -r backend/requirements.txt
```

---

## 💻 Local Development

Run both frontend and backend together:

```bash
npm run dev:all
```

### Application URLs

| Service     | URL                                            |
| ----------- | ---------------------------------------------- |
| Frontend    | [http://localhost:3000](http://localhost:3000) |
| Backend API | [http://localhost:5000](http://localhost:5000) |

---

# 🌐 Deployment

## Option 1 — Render (Recommended) 🔥

Best for full-stack deployments that closely match local development.

### Steps

```bash
# Push your code
git push

# Import repository on Render
# Click Deploy
```

### Benefits

* ✅ Simple setup
* ✅ Full backend support
* ✅ No architecture changes
* ✅ 750 free hours/month
* ✅ Works seamlessly with Flask

### Notes

* Free instances sleep after 15 minutes
* Cold wake-up: ~30–60 seconds

📘 See `RENDER_DEPLOYMENT.md` for the full deployment guide.

---

## Option 2 — Vercel (Serverless)

Best for globally distributed frontend deployments with instant scaling.

### Steps

```bash
# Push your code
git push

# Import repository on Vercel
# Click Deploy
```

### Benefits

* ✅ Global CDN
* ✅ Fast frontend delivery
* ✅ Auto scaling
* ✅ HTTPS enabled by default

### Notes

* Serverless cold starts may take 2–3 seconds
* Functions have execution limits

📘 See `VERCEL_SETUP.md` for setup instructions.

---

# 🛠 Tech Stack

## Frontend

* React 19
* TypeScript
* Vite
* Tailwind CSS v4
* Framer Motion

## Backend

* Python
* Flask
* OpenCV
* Vercel Serverless Functions

## AI / Machine Learning

Current implementation:

* Rule-based recommendation engine
* Feature and color analysis

Optional advanced setup:

* Custom ML model training
* Fashion style classification pipelines

📘 See `ML_MODEL_SUMMARY.md` for ML architecture details.

---

# 📁 Project Structure

```bash
refresh/
│
├── src/                         # React frontend
│   ├── components/              # Reusable UI components
│   ├── pages/                   # Application pages
│   └── services/                # API & utility services
│
├── backend/                     # Flask backend
│   ├── app.py                   # Main development server
│   ├── app_with_model.py        # ML-powered backend
│   ├── train_model.py           # Model training script
│   └── requirements.txt         # Python dependencies
│
├── api/                         # Vercel serverless functions
│   ├── analyze-fashion.py       # AI analysis endpoint
│   └── health.py                # Health check
│
├── public/                      # Static assets
└── README.md
```

---

# 📜 Available Scripts

```bash
# Frontend development
npm run dev

# Backend development
npm run dev:backend

# Run frontend + backend
npm run dev:all

# Production build
npm run build
```

---

# 🧪 Training Your Own ML Model

Want to build a custom fashion classifier?

## Steps

1. Review `ML_MODEL_SUMMARY.md`
2. Follow `backend/TRAINING_GUIDE.md`
3. Train the model:

```bash
python backend/train_model.py
```

4. Replace:

```bash
backend/app.py
```

with:

```bash
backend/app_with_model.py
```

---

## Minimum Dataset Requirements

| Requirement         | Recommendation |
| ------------------- | -------------- |
| Images per style    | 200+           |
| Total dataset size  | 2,000+         |
| Training time (CPU) | 2–4 hours      |

---

# 🧰 Troubleshooting

## 📷 Camera Issues

If your camera activates but no video appears:

1. Check browser console (`F12`)
2. Allow camera permissions
3. Refresh the page
4. Try uploading an image instead

---

## 🔌 Backend Connection Problems

If you see:

```txt
Cannot connect to analysis server
```

Try:

```bash
npm run dev:backend
```

or:

```bash
npm run dev:all
```

Also ensure port `5000` is not already in use.

---

## 🚨 Deployment Issues

### Common causes

* Camera access requires HTTPS
* Serverless functions timing out
* Incorrect environment variables

### Recommended checks

* Review deployment logs
* Verify API routes
* Confirm Python dependencies installed correctly

📘 See `DEPLOYMENT.md` for advanced troubleshooting.

---

# 📌 Roadmap

* [ ] Real-time AI stylist chat
* [ ] Advanced body-type analysis
* [ ] Fashion trend forecasting
* [ ] Mobile application
* [ ] Multi-language support
* [ ] User wardrobe management
* [ ] AI-generated lookbooks

---

# 🤝 Contributing

Contributions, ideas, and feature suggestions are welcome.

```bash
# Create a feature branch
git checkout -b feature/amazing-feature

# Commit changes
git commit -m "Add amazing feature"

# Push branch
git push origin feature/amazing-feature
```

---

# 📄 License

This project is licensed under the MIT License.

---

<div align="center">

### REFRESH

AI × Fashion × Identity

Built with React, Flask, and Machine Learning.

[GitHub](https://github.com/Manaswin05) · [LinkedIn](https://www.linkedin.com/in/manaswin-sripatnala/)

</div>
