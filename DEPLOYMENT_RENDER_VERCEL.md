# Deployment Guide: Backend on Render + Frontend on Vercel

## Overview
This guide walks you through deploying:
- **Backend**: Express API on [Render](https://render.com)
- **Frontend**: React/Vite app on [Vercel](https://vercel.com)

---

## Part 1: Backend Deployment on Render

### Prerequisites
- GitHub account with your code pushed
- MongoDB Atlas account (for database)
- Render account (https://render.com)

### Step 1: Prepare Your Backend

1. **Ensure Backend has Proper Port Configuration**
   - The backend should read `PORT` from environment variables
   - Render assigns a port dynamically via `process.env.PORT`
   - Check your `server.js` end to ensure it listens on the correct port:

```javascript
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

2. **Add `.env` example file** in `DCIT-323-IA-Backend/`:
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5005
NODE_ENV=production
```

3. **Push to GitHub** - Ensure your entire project is pushed to GitHub.

### Step 2: Create MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user (username & password)
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/database_name`
5. Keep this string for later

### Step 3: Deploy Backend on Render

1. **Go to Render Dashboard** (https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. **Connect Repository:**
   - Select your GitHub repository
   - If you need to reconnect GitHub, authorize Render

4. **Configure Service:**
   - **Name**: `nexuscoin-api` (or any name)
   - **Region**: Choose closest to your location
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: `DCIT-323-IA-Backend` (important!)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. **Add Environment Variables:**
   Click **"Advanced"** and add:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Generate a strong random string (e.g., using `openssl rand -hex 32`)
   - `NODE_ENV`: `production`
   - `CORS_ORIGIN`: Leave blank or set to your frontend Vercel URL later

6. **Choose Plan:**
   - Select **Free** (or Paid for better performance)
   - Click **"Create Web Service"**

7. **Wait for Deployment:**
   - Render will build and deploy your backend
   - You'll get a URL like: `https://nexuscoin-api.onrender.com`
   - Copy this URL (you'll need it for frontend)

8. **Test Backend:**
   - Visit `https://your-render-url/api/health`
   - Should return: `{"message":"NexusCoin API is running"}`

### Step 4: Update CORS on Backend (Optional but Recommended)

If you want to restrict CORS to only your Vercel frontend:

1. In `DCIT-323-IA-Backend/server.js`, update CORS:
```javascript
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5173', // Vite dev
      process.env.CORS_ORIGIN, // Vercel frontend URL
      'https://your-vercel-domain.vercel.app'
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
```

2. Push changes to GitHub
3. Render will auto-redeploy

---

## Part 2: Frontend Deployment on Vercel

### Prerequisites
- GitHub account with your code pushed
- Vercel account (https://vercel.com)
- Your Render backend URL

### Step 1: Prepare Frontend

1. **Create `.env.production` file** in root directory:
```
VITE_API_URL=https://your-render-backend-url/api
```

Example:
```
VITE_API_URL=https://nexuscoin-api.onrender.com/api
```

2. **Ensure `src/api.js` uses the environment variable:**
   - Current setup already uses: `const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5005/api";` ✓

3. **Test Build Locally:**
```bash
npm run build
npm run preview
```

4. **Push to GitHub**

### Step 2: Deploy Frontend on Vercel

1. **Go to Vercel Dashboard** (https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. **Import Git Repository:**
   - Select your GitHub repository
   - Click **"Import"**

4. **Configure Project:**
   - **Project Name**: `nexuscoin` (or any name)
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./` (or blank)
   - **Build Command**: `npm run build` (Vercel usually auto-detects)
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. **Add Environment Variables:**
   - Click **"Environment Variables"**
   - Add:
     - **Name**: `VITE_API_URL`
     - **Value**: `https://your-render-backend-url/api`
   - Click **"Add"**

   Example:
   ```
   VITE_API_URL=https://nexuscoin-api.onrender.com/api
   ```

6. **Deploy:**
   - Click **"Deploy"**
   - Vercel will build and deploy your frontend
   - You'll get a URL like: `https://nexuscoin.vercel.app`

7. **Test Frontend:**
   - Visit your Vercel URL
   - Try signing up or logging in
   - Should communicate with your Render backend

### Step 3: Update Backend CORS (if restricted)

If you restricted CORS in Step 4 of backend deployment:

1. Go to Render Dashboard
2. Select your `nexuscoin-api` service
3. Click **"Environment"**
4. Update `CORS_ORIGIN` to your Vercel URL: `https://nexuscoin.vercel.app`
5. Click **"Save"**
6. Service will auto-redeploy

---

## Part 3: Continuous Updates

### Updating Backend
1. Make changes in `DCIT-323-IA-Backend/`
2. Commit and push to GitHub
3. Render auto-deploys on push to main branch

### Updating Frontend
1. Make changes in `src/`
2. Commit and push to GitHub
3. Vercel auto-deploys on push to main branch

---

## Part 4: Troubleshooting

### Frontend Can't Connect to Backend
1. **Check CORS:**
   - Open browser console (F12)
   - Look for CORS errors
   - Ensure backend `CORS_ORIGIN` includes frontend URL

2. **Check API URL:**
   - In browser DevTools → Application → Environment Variables
   - Verify `VITE_API_URL` is correct
   - Try visiting the backend health endpoint directly

3. **Check Backend Health:**
   - Visit `https://your-render-backend-url/api/health`
   - If it returns JSON, backend is running

### Backend Issues on Render
- **Check logs:** Render Dashboard → Your Service → "Logs" tab
- **Common issues:**
  - MongoDB connection failed: Check `MONGODB_URI` env var
  - Port binding: Make sure code reads `process.env.PORT`
  - Dependencies: Check `DCIT-323-IA-Backend/package.json`

### Frontend Build Fails on Vercel
- **Check build logs:** Vercel Dashboard → Your Project → "Build Logs" tab
- **Common issues:**
  - Missing environment variables
  - Wrong build command
  - Dependency issues

---

## Part 5: Optional Enhancements

### 1. Custom Domain
- **Render**: Settings → Custom Domain
- **Vercel**: Settings → Domains → Add a domain

### 2. SSL/HTTPS
- Both Render and Vercel provide free HTTPS automatically

### 3. Database Backups
- Configure MongoDB Atlas Backup in their settings

### 4. Monitoring
- Render: Metrics tab in dashboard
- Vercel: Analytics in dashboard

---

## URLs to Remember

| Service | Type | URL |
|---------|------|-----|
| **Render** | Backend | `https://your-render-url/api` |
| **Vercel** | Frontend | `https://your-vercel-domain.vercel.app` |
| **MongoDB Atlas** | Database | Your connection string |

---

## Next Steps

1. ✅ Set up MongoDB Atlas
2. ✅ Deploy backend on Render
3. ✅ Get Render backend URL
4. ✅ Deploy frontend on Vercel with backend URL
5. ✅ Test full application flow
6. ✅ Set up custom domains (optional)
