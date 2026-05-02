# How to Get Your Gemini API Key

## Step 1: Go to Google AI Studio
Visit: **https://aistudio.google.com/apikey**

## Step 2: Sign in with Google
Use your Google account to sign in.

## Step 3: Create API Key
1. Click **"Get API key"** or **"Create API key"**
2. Select **"Create API key in new project"** (or choose an existing project)
3. Copy the generated API key

## Step 4: Add to Your Project
1. Open the `.env` file in your project root
2. Replace `"your-actual-key-here"` with your actual key:

```
GEMINI_API_KEY="AIzaSyC_your_actual_key_here_xxxxxxxxxxxxx"
```

3. Save the file
4. Restart your dev server (stop and run `npm run dev` again)

## Important Notes
- **Keep your API key secret** — never commit it to Git or share it publicly
- The `.env` file is already in `.gitignore` so it won't be committed
- Free tier includes generous usage limits for testing
- If you see "GEMINI_API_KEY is not configured" error, check that:
  - The `.env` file exists in the project root
  - The key is properly formatted (no extra spaces)
  - You restarted the dev server after adding the key

## Pricing
- Gemini 2.5 Flash has a **free tier** with rate limits
- Check current pricing at: https://ai.google.dev/pricing

## Troubleshooting
If the camera still doesn't work after adding the key:
1. Check browser console (F12) for errors
2. Make sure you granted camera permissions to the browser
3. Try refreshing the page
4. Check that your browser supports `getUserMedia` (all modern browsers do)
