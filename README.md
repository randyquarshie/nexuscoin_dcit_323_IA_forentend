[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/fcRde9Vj)
# NexusCoin - Coinbase Clone with Full-Stack Integration

## 📋 Overview

This is a complete cryptocurrency platform built with **React.js**, **Tailwind CSS** frontend and **Node.js/Express + MongoDB** backend. The application includes user authentication, cryptocurrency data management, and a fully functional trading platform interface.

---

## 🚀 Getting Started

### Frontend Setup

1. **Clone Your Repository**
```bash
git clone <your-repository-url>
cd coinbase-clone-quarshierandy
```

2. **Install Dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.local.example .env.local
```

4. **Update API URL in .env.local**
```env
VITE_API_URL=http://localhost:5000/api
```

5. **Start the Development Server**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

1. **Navigate to backend directory**
```bash
cd DCIT-323-IA
```

2. **Install Dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Configure MongoDB connection**
```env
MONGODB_URI=mongodb://localhost:27017/nexuscoin
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:5173
```

5. **Start the Backend Server**
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

---

## ✨ Features

### Frontend Features
- ✅ User Registration & Login
- ✅ Protected User Dashboard/Profile
- ✅ Browse All Cryptocurrencies
- ✅ View Top Gainers
- ✅ View New Listings
- ✅ Search Functionality
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Modern UI with Tailwind CSS

### Backend Features
- ✅ JWT Authentication System
- ✅ Secure Password Hashing (bcryptjs)
- ✅ MongoDB Integration
- ✅ RESTful API Endpoints
- ✅ Error Handling & Validation
- ✅ CORS Support

---

### Technical Requirements

#### Frontend
- [ ] Use **React Router** for client-side navigation
- [ ] Use **functional components** with React hooks
- [ ] Create **reusable components** (Button, Card, CryptoRow, etc.)
- [ ] Use **Tailwind CSS** for all styling
- [ ] Implement **responsive design** (mobile, tablet, desktop)
- [ ] Use **React state management** (useState, useContext)
- [ ] Follow **proper file structure** and naming conventions
- [ ] Write **clean, readable code** with appropriate comments

#### Backend
- [ ] Use **Node.js** with **Express.js**
- [ ] Use **MongoDB** with **Mongoose**
- [ ] Implement **JWT authentication**
- [ ] Create **proper data models** (User, Crypto)
- [ ] Implement **RESTful API routes**
- [ ] Use **middleware** for authentication & validation
- [ ] Handle **errors appropriately**
- [ ] Implement **CORS** for security

---

## 📁 Project Structure

```
src/
├── assets/          # Images, icons, and other static files
├── components/      # Reusable React components
│   ├── common/      # Shared components (Button, Card, Input, etc.)
│   ├── layout/      # Layout components (Navbar, Footer, Sidebar)
│   └── crypto/      # Crypto-specific components (CryptoCard, PriceChart)
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Explore.jsx
│   ├── AssetDetail.jsx
│   ├── Learn.jsx
│   ├── SignIn.jsx
│   └── SignUp.jsx
├── data/            # Mock data and constants
├── hooks/           # Custom React hooks (optional)
├── App.jsx          # Main application with routing
├── App.css          # Global styles (if needed)
├── main.jsx         # Application entry point
└── index.css        # Tailwind CSS imports
```

---

## 🎨 Design Reference

Visit [coinbase.com](https://www.coinbase.com/) 

- Overall layout and structure across all pages
- Consistent color scheme and typography
- Navigation flow between pages
- Responsive behavior on all screen sizes
- User interface patterns and interactions

---

## 💡 Helpful Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Heroicons](https://heroicons.com/) - Free SVG icons
- [reacticons](https://react-icons.github.io/react-icons/) - Free SVG icons

---

## 🌐 Deployment on Netlify

You must deploy your completed project on **Netlify**.
"# nexuscoin_dcit_323_IA" 
