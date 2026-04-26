# Brain-to-Text UI - Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (free)
- Render account (free)
- Git installed

---

## Step 1: Push to GitHub

### Option A: Create a new repository on GitHub
1. Go to [github.com/new](https://github.com/new)
2. Create a repository named `Brain-to-text-ui`
3. Run these commands in your project directory:

```bash
git remote add origin https://github.com/YOUR_USERNAME/Brain-to-text-ui.git
git branch -M main
git push -u origin main
```

### Option B: If already have a remote
```bash
git add .
git commit -m "Deploy: Add Vercel and Render configuration"
git push origin main
```

---

## Step 2: Deploy Frontend to Vercel (Free)

### Instructions:
1. Go to [vercel.com](https://vercel.com)
2. Click "**New Project**"
3. Import your GitHub repository
4. Set build settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables:
   - `VITE_API_URL` = `https://YOUR_BACKEND_URL.onrender.com`
6. Click **Deploy**

**Vercel URL:** `https://your-project-name.vercel.app`

---

## Step 3: Deploy Backend to Render (Free)

### Instructions:
1. Go to [render.com](https://render.com)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Fill in the details:
   - **Name**: `brain-to-text-backend`
   - **Runtime**: Python 3.11
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variables:
   - `CORS_ORIGINS` = `https://your-project-name.vercel.app,http://localhost:3000`
6. Click **Create Web Service**

**Backend URL:** `https://brain-to-text-backend.onrender.com`

---

## Step 4: Update Frontend Environment

After getting your backend URL from Render:

1. Go to Vercel Dashboard
2. Select your project
3. Settings → Environment Variables
4. Update `VITE_API_URL` with your Render backend URL
5. Click "Redeploy" to rebuild

---

## Step 5: Update Backend CORS

After getting your Vercel frontend URL:

1. Go to Render Dashboard
2. Select your backend service
3. Environment → Update `CORS_ORIGINS`
4. Add your Vercel URL (service will auto-redeploy)

---

## Important Notes

### Free Tier Limitations:
- **Vercel**: Free tier includes unlimited deployments, good for frontend
- **Render**: Free tier has limited uptime. Services spin down after 15 min of inactivity
  - Cold starts may take 30-50 seconds
  - To avoid cold starts, upgrade to paid plan

### Alternative: Both on Vercel (Serverless)
You can deploy **both frontend and backend on Vercel** using:
- Frontend: Standard Vercel deployment
- Backend: Vercel Functions (serverless Python)

This requires restructuring your backend to be serverless. Let me know if you want this setup instead!

---

## Local Development

Create `.env.local` in the root directory:
```
VITE_API_URL=http://localhost:8000
```

Then run:
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd backend && uvicorn main:app --reload
```

Frontend: http://localhost:5173
Backend: http://localhost:8000/docs

---

## Troubleshooting

**CORS Errors:**
- Check backend CORS_ORIGINS environment variable
- Ensure frontend URL is listed in backend CORS settings

**Backend not loading models:**
- Ensure `.mat` files and model files are in git
- Check file paths in backend/utils/inference.py

**Render service keeps sleeping:**
- Upgrade to paid Starter plan ($7/month)
- Or keep Render free and use Vercel Functions for backend
