# NexusCoin - Quick Start Guide

Complete setup and running instructions for the NexusCoin cryptocurrency platform.

## 📦 Project Structure

```
coinbase-clone-quarshierandy/
├── DCIT-323-IA/                 # Backend API
│   ├── server.js                # Express server entry point
│   ├── User.js                  # User model
│   ├── Crypto.js                # Crypto model
│   ├── authController.js        # Auth logic
│   ├── authRoutes.js            # Auth routes
│   ├── authMiddleware.js        # JWT middleware
│   ├── cryptoController.js      # Crypto logic
│   ├── cryptoRoutes.js          # Crypto routes
│   ├── package.json
│   ├── .env
│   └── README_COMPLETE.md
├── src/                         # Frontend React app
│   ├── pages/
│   │   ├── SignUp.jsx
│   │   ├── SignIn.jsx
│   │   ├── Profile.jsx
│   │   └── Explore.jsx
│   ├── components/
│   ├── api.js                   # API utility functions
│   └── App.jsx
├── .env.local                   # Frontend env vars
├── README.md                    # This file
└── DEPLOYMENT_GUIDE.md          # Deployment instructions
```

---

## 🚀 Quick Start (Development)

### Prerequisites
- Node.js v14+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Step 1: Install Backend Dependencies

```bash
cd DCIT-323-IA
npm install
cd ..
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

### Step 3: Configure MongoDB

**Option A: Local MongoDB**
```env
# DCIT-323-IA/.env
MONGODB_URI=mongodb://localhost:27017/nexuscoin
```

**Option B: MongoDB Atlas**
1. Create account at [mongodb.com](https://mongodb.com)
2. Get connection string
3. Add to `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexuscoin
```

### Step 4: Start Backend Server

```bash
cd DCIT-323-IA
npm run dev
```

Terminal should show:
```
🚀 NexusCoin API Server running on http://localhost:5000
✅ MongoDB connected
```

### Step 5: Start Frontend Server (New Terminal)

```bash
npm run dev
```

Terminal should show:
```
  ➜  Local:   http://localhost:5173/
```

### Step 6: Open in Browser

Visit `http://localhost:5173`

---

## 🧪 Testing the Application

### Test 1: User Registration
1. Click "Sign up"
2. Enter name, email, password
3. Submit
4. Should redirect to home after successful registration

### Test 2: User Login
1. Click "Sign in"
2. Enter email and password
3. Submit
4. Should redirect to home

### Test 3: View Profile
1. Login first
2. Click "My Profile" (top right)
3. Should show user information

### Test 4: View Cryptocurrencies
1. Click "Explore" in navigation
2. Should load list of cryptocurrencies
3. Try searching
4. Try filtering (Gainers/Losers)

### Test 5: Add New Crypto (Backend)
```bash
curl -X POST http://localhost:5000/api/crypto \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dogecoin",
    "symbol": "DOGE",
    "price": 0.15,
    "image": "https://example.com/doge.png",
    "change24h": 5.5
  }'
```

---

## 🔧 Environment Variables

### Backend (DCIT-323-IA/.env)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/nexuscoin

# JWT
JWT_SECRET=nexuscoin_secret_key_2024

# Frontend CORS
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env.local)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📚 API Endpoints Reference

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
POST   /api/auth/logout      - Logout user
GET    /api/auth/profile     - Get user profile (protected)
```

### Cryptocurrencies
```
GET    /api/crypto           - Get all cryptos
GET    /api/crypto/gainers   - Get top gainers
GET    /api/crypto/new       - Get new listings
GET    /api/crypto/:id       - Get single crypto
POST   /api/crypto           - Add new crypto
PUT    /api/crypto/:id       - Update crypto
DELETE /api/crypto/:id       - Delete crypto
```

---

## 🐛 Common Issues & Solutions

### Backend won't start
**Error**: `Cannot find module 'express'`
```bash
cd DCIT-323-IA
npm install
npm run dev
```

### MongoDB connection fails
**Error**: `MongoServerError`
- Check MONGODB_URI is correct
- If using Atlas, whitelist your IP
- Verify credentials in connection string

### Frontend can't reach backend
**Error**: `CORS error` or `fetch failed`
- Ensure backend is running on port 5000
- Check VITE_API_URL in .env.local
- Try accessing `http://localhost:5000/api/health`

### Port already in use
**Error**: `EADDRINUSE`
```bash
# Change PORT in DCIT-323-IA/.env
PORT=5001
```

---

## 🎯 Project Features

### ✅ Completed
- [x] JWT Authentication
- [x] User Registration & Login
- [x] Protected Profile Page
- [x] MongoDB Data Storage
- [x] Cryptocurrency Management
- [x] Search & Filter
- [x] Responsive Design
- [x] API Integration

### 📋 To Enhance
- [ ] Add password reset
- [ ] Add 2FA authentication
- [ ] Add trading history
- [ ] Add wallet integration
- [ ] Add real-time price updates
- [ ] Add user preferences
- [ ] Add admin dashboard

---

## 📖 Documentation Files

- **README.md** - Project overview and features
- **DCIT-323-IA/README_COMPLETE.md** - Complete backend API documentation
- **DEPLOYMENT_GUIDE.md** - Deploy to Render and Netlify

---

## 💾 Commits to GitHub

Push your code:
```bash
# Backend
cd DCIT-323-IA
git add .
git commit -m "feat: Complete NexusCoin backend API"
git push origin main

# Frontend (from root)
cd ..
git add .
git commit -m "feat: Integrate NexusCoin backend API"
git push origin main
```

---

## 🚀 Ready to Deploy?

See **DEPLOYMENT_GUIDE.md** for:
- Deploy backend to Render
- Deploy frontend to Netlify
- Connect MongoDB Atlas
- Production environment setup

---

## 📞 Need Help?

1. **Check logs** - Backend and Frontend terminal output
2. **API Testing** - Use Postman or curl
3. **Browser Console** - Check for JavaScript errors
4. **Network Tab** - Verify API calls are reaching backend

---

## 🎉 You're All Set!

Your NexusCoin platform is ready:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Database: MongoDB

Start building! 🚀
