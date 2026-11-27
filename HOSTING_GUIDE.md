# SMART HEALTH BOT — STEP-BY-STEP FREE CLOUD HOSTING GUIDE

Follow these exact steps to host both the Backend and Frontend online for free so anyone can access your chatbot via a public `https://...` link.

---

## 🎯 RECOMMENDED HOSTING ARCHITECTURE (100% Free):
- **Backend (Python FastAPI):** Host on **[Render.com](https://render.com)** (Free Tier Web Service).
- **Frontend (React + Vite):** Host on **[Vercel.com](https://vercel.com)** (Free Tier).

---

## PART 1: Prepare Your Code on GitHub (5 Minutes)

1. Go to **[github.com](https://github.com)** and create a new free account (or log in).
2. Click **New Repository** ➡️ Name it: `smart-health-bot` ➡️ Keep it **Public** ➡️ Click **Create repository**.
3. On your computer, open your project folder:
   `C:\Users\Admin\Desktop\health_bot`
4. On the GitHub webpage, click **"uploading an existing file"** link.
5. Drag and drop all files and folders from `health_bot` **EXCEPT** `.env`, `.venv`, and `node_modules`.
   *(Or click "Upload files" and upload `backend` and `frontend` folders).*
6. Click **Commit changes**.

---

## PART 2: Deploy Backend to Render.com (3 Minutes)

1. Go to **[Render.com](https://render.com)** and sign up using your GitHub account.
2. Click **New +** ➡️ Choose **Web Service**.
3. Select your `smart-health-bot` repository from GitHub.
4. Fill in the deployment settings:
   - **Name:** `smart-health-bot-api`
   - **Root Directory:** `backend`
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port 10000`
   - **Plan:** Free
5. Scroll down to **Environment Variables** ➡️ Add:
   - `GROQ_API_KEY` = *(Paste your Groq key: `gsk_...`)*
   - `GEMINI_API_KEY` = *(Paste your Gemini key: `AIza...`)*
6. Click **Create Web Service**.
7. Render will build and deploy your backend in ~2 minutes and give you an HTTPS URL:
   👉 Example: `https://smart-health-bot-api.onrender.com`

---

## PART 3: Deploy Frontend to Vercel (2 Minutes)

1. Go to **[Vercel.com](https://vercel.com)** and log in with GitHub.
2. Click **Add New...** ➡️ **Project**.
3. Import your `smart-health-bot` repository.
4. In the configuration screen:
   - **Root Directory:** Click "Edit" and choose `frontend`.
   - **Framework Preset:** Vite (automatically detected).
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
6. In 30 seconds, Vercel will give you a live production URL:
   👉 Example: `https://smart-health-bot.vercel.app`

---

## PART 4: Connect Frontend to Backend

1. In your `frontend/src/api.js` file, replace `/api` with your live Render backend URL:
   ```javascript
   const API_BASE = 'https://smart-health-bot-api.onrender.com/api';
   ```
2. Commit this change to GitHub. Vercel will automatically redeploy!

---

## 🚀 Quick Alternative: Instant Public URL with Localtunnel / Ngrok
If you want an immediate live link right now for your presentation without setting up cloud accounts, you can run a tunnel:
1. Double-click `START_SERVERS.bat` to keep servers running.
2. Run this command in terminal:
   `npx localtunnel --port 5173`
3. It will give you an instant live URL like `https://funny-bot-42.loca.lt` accessible worldwide!
