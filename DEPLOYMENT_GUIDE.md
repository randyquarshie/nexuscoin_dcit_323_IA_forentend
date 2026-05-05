# NexusCoin Full-Stack Deployment Guide

Complete guide to deploy both frontend and backend of the NexusCoin cryptocurrency platform.

## Prerequisites

- GitHub account
- Render.com account (for backend)
- Netlify account (for frontend)  
- MongoDB Atlas account (for database)

---

## 🎯 Step 1: Set Up MongoDB Atlas

### 1.1 Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a new project
4. Create a cluster (Free tier is fine)

### 1.2 Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. It will look like: `mongodb+srv://username:password@cluster.mongodb.net/nexuscoin?retryWrites=true&w=majority`

### 1.3 Create Database User
1. Go to "Database Access"
2. Create a new database user
3. Save the username and password (use in connection string)

### 1.4 Allow Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (0.0.0.0/0) for development
4. Confirm

---

## 🚀 Step 2: Deploy Backend to Render

### 2.1 Prepare Backend Code
1. Go to `DCIT-323-IA` folder
2. Ensure `.gitignore` includes `node_modules` and `.env`
3. Commit all code to GitHub

```bash
cd DCIT-323-IA
git add .
git commit -m "Backend API ready for deployment"
git push origin main
```

### 2.2 Create Render Service
1. Go to [render.com](https://render.com)
2. Sign up or log in with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: nexuscoin-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### 2.3 Set Environment Variables on Render
Click "Environment" and add:

```
PORT=10000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexuscoin?retryWrites=true&w=majority
JWT_SECRET=your_strong_random_secret_key_here_min_32_chars
FRONTEND_URL=https://your-frontend-url.netlify.app
```

### 2.4 Deploy
1. Click "Create Web Service"
2. Wait for deployment to complete
3. Note your backend URL (e.g., `https://nexuscoin-api.onrender.com`)

---

## 🎨 Step 3: Deploy Frontend to Netlify

### 3.1 Build Frontend for Production
```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### 3.2 Create .env.production
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

### 3.3 Deploy to Netlify

**Option A: GitHub Integration (Recommended)**

1. Go to [netlify.com](https://netlify.com)
2. Sign up or log in
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Configure:
   - **Branch to deploy**: main
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add environment variable:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.onrender.com/api`
7. Click "Deploy site"

**Option B: Manual Deployment**

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Configure environment variables in site settings

### 3.4 Configure Environment Variables
1. Go to "Site settings" → "Build & deploy" → "Environment"
2. Add environment variable:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.onrender.com/api`
3. Trigger a rebuild from "Deployments" tab

---

## ✅ Step 4: Verify Deployment

### 4.1 Test Backend API
```bash
curl https://your-backend-url.onrender.com/api/health
```

Should return:
```json
{"message": "NexusCoin API is running"}
```

### 4.2 Test Authentication
```bash
curl -X POST https://your-backend-url.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 4.3 Test Frontend
1. Visit your Netlify URL
2. Try signing up
3. Try logging in
4. Try viewing profile
5. Try viewing cryptocurrencies

---

## 🔧 Troubleshooting

### Backend Issues

**"Cannot find module 'express'"**
- Run `npm install` in the backend folder

**MongoDB Connection Error**
- Check MONGODB_URI in environment variables
- Verify IP whitelist in MongoDB Atlas
- Ensure database user has correct password

**CORS Error**
- Update FRONTEND_URL environment variable
- Restart the service

**Port Already in Use**
- Change PORT variable
- Render assigns ports automatically

### Frontend Issues

**API not responding**
- Check VITE_API_URL environment variable
- Verify backend is running
- Check browser console for errors

**Environmental variable not loading**
- Restart the build after setting variables
- Clear browser cache
- Check .env file naming (should be `.env.local` for local dev)

**Blank page on load**
- Check browser console for errors
- Verify build was successful
- Check Netlify deployment logs

---

## 📋 Deployment Checklist

Backend:
- [ ] Code pushed to GitHub
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] MongoDB Atlas set up
- [ ] Backend deployed to Render
- [ ] API endpoints tested

Frontend:
- [ ] Code pushed to GitHub
- [ ] All dependencies installed
- [ ] VITE_API_URL environment variable set
- [ ] Frontend built successfully
- [ ] Frontend deployed to Netlify
- [ ] Frontend pages tested

Integration:
- [ ] Frontend can register users
- [ ] Frontend can login users
- [ ] Frontend can access profile
- [ ] Frontend can view cryptocurrencies
- [ ] Token persists on page reload
- [ ] Logout works correctly

---

## 📊 Environment Variables Summary

### Backend (.env)
```
PORT=10000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/nexuscoin
JWT_SECRET=strong_secret_key_minimum_32_characters_long
FRONTEND_URL=https://frontend-url.netlify.app
```

### Frontend (.env.local)
```
VITE_API_URL=https://backend-url.onrender.com/api
```

---

## 🔐 Security Tips

1. **Use strong JWT secret** - min 32 characters, random
2. **Enable IP whitelisting** on MongoDB Atlas for production
3. **Use HTTPS only** - both services provide this by default
4. **Rotate secrets regularly** - update JWT_SECRET every 3 months
5. **Monitor error logs** - check Render and Netlify dashboards
6. **Keep dependencies updated** - run `npm update` regularly

---

## 📞 Support

If deployment issues occur:
1. Check service logs in Render dashboard
2. Check build logs in Netlify dashboard
3. Verify all environment variables are set
4. Test API endpoints with Postman/curl
5. Check browser console for frontend errors

---

## 🎉 Success!

Once deployed, share these links:
- **Backend API**: https://your-backend.onrender.com
- **Frontend**: https://your-frontend.netlify.app
- **GitHub Repo**: https://github.com/your-username/coinbase-clone-quarshierandy
