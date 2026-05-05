# Deployment Checklist: Render + Vercel

## Before Deployment

### Backend (Render)
- [ ] Backend code is in `DCIT-323-IA-Backend/` folder
- [ ] All backend code is pushed to GitHub
- [ ] Create MongoDB Atlas account and database
- [ ] MongoDB connection string obtained
- [ ] Generate JWT_SECRET (run: `openssl rand -hex 32`)
- [ ] `server.js` reads `process.env.PORT` (✓ Already configured)
- [ ] `package.json` has correct `start` script: `node server.js`

### Frontend (Vercel)
- [ ] All frontend code pushed to GitHub
- [ ] `src/api.js` uses `import.meta.env.VITE_API_URL` (✓ Already configured)
- [ ] `.env.production` created with backend URL
- [ ] `vite.config.js` build settings correct
- [ ] `package.json` has correct build script: `vite build`

---

## Deployment Steps

### Step 1: Deploy Backend
- [ ] Create Render account (https://render.com)
- [ ] Create MongoDB Atlas cluster
- [ ] Link GitHub account to Render
- [ ] Create new Web Service on Render
  - Root Directory: `DCIT-323-IA-Backend`
  - Build: `npm install`
  - Start: `npm start`
- [ ] Add environment variables:
  - `MONGODB_URI` = Your MongoDB connection string
  - `JWT_SECRET` = Generated secret
  - `NODE_ENV` = `production`
- [ ] Deploy and test backend URL
  - Visit: `https://your-render-url/api/health`

### Step 2: Deploy Frontend
- [ ] Create Vercel account (https://vercel.com)
- [ ] Link GitHub account to Vercel
- [ ] Create new project
  - Select your GitHub repository
  - Framework: Vite
- [ ] Add environment variables:
  - `VITE_API_URL` = Your Render backend URL (e.g., `https://nexuscoin-api.onrender.com/api`)
- [ ] Deploy and test frontend
  - Visit: `https://your-vercel-url.vercel.app`

### Step 3: Test Full Integration
- [ ] Visit frontend URL
- [ ] Try signing up/logging in
- [ ] Check browser console for errors
- [ ] Verify API calls reach backend

---

## Post-Deployment

### Monitoring
- [ ] Set up Render logs monitoring
- [ ] Set up Vercel logs monitoring
- [ ] Set up MongoDB Atlas alerts (optional)

### Updates
- [ ] Backend: Push to GitHub → Render auto-deploys
- [ ] Frontend: Push to GitHub → Vercel auto-deploys

### Custom Domain (Optional)
- [ ] Register domain
- [ ] Configure on Render for backend
- [ ] Configure on Vercel for frontend

---

## Important URLs

### Development (Local)
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5005`

### Production
- Frontend: `https://your-vercel-domain.vercel.app`
- Backend: `https://your-render-url/api`
- MongoDB: MongoDB Atlas connection

---

## Troubleshooting Quick Links

| Issue | Solution |
|-------|----------|
| Frontend can't connect to backend | Check CORS settings + verify `VITE_API_URL` env var |
| Backend won't start on Render | Check logs, verify `MONGODB_URI`, ensure `PORT` is configured |
| Build fails on Vercel | Check build logs, verify env vars, check `package.json` scripts |
| MongoDB connection fails | Verify connection string, check IP whitelist in Atlas |

---

## File Reference

- 📖 Full Guide: [DEPLOYMENT_RENDER_VERCEL.md](./DEPLOYMENT_RENDER_VERCEL.md)
- 🔧 Backend Config: [DCIT-323-IA-Backend/.env.example](./DCIT-323-IA-Backend/.env.example)
- 🎨 Frontend Prod: [.env.production](./.env.production)
- 🎨 Frontend Dev: [.env.development](./.env.development)
