# ⚡ Quick Start Guide - Noor Al-Rahman Academy

Get up and running in 5 minutes!

## 🎯 Prerequisites

- Node.js v16+ installed
- MongoDB installed and running
- Terminal/Command Prompt

## 🚀 Quick Setup

### 1️⃣ Start MongoDB

```bash
# Windows
net start MongoDB
# or
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### 2️⃣ Setup Backend (Terminal 1)

```bash
# Navigate to backend
cd d:\work\Perfume5-main\noor-al-rahman\backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Start server
npm run dev
```

✅ **Backend running on http://localhost:5000**

### 3️⃣ Setup Frontend (Terminal 2)

```bash
# Navigate to frontend
cd d:\work\Perfume5-main\noor-al-rahman\frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

✅ **Frontend running on http://localhost:3000**

### 4️⃣ Open Browser

Visit: **http://localhost:3000**

## 🎨 Test Features

### ✅ Core Features Test:

1. **Language Toggle:**
   - Click globe icon → Text changes to Arabic (RTL)
   - Click again → Back to English (LTR)

2. **Theme Toggle:**
   - Click moon/sun icon → Dark mode
   - Click again → Light mode

3. **Hero Slider:**
   - Auto-plays every 6 seconds
   - Click arrows to navigate
   - Click dots to jump to slide

4. **Navigation:**
   - Click "About Us" → About page
   - Click "Our Teachers" → Teachers profiles
   - Click "Course Prices" → Pricing plans

5. **Authentication:**
   - Click "Login" → Login page
   - Click "Sign up here" → Registration
   - Fill form and create account
   - Should redirect with welcome message

## 📁 Project Structure

```
noor-al-rahman/
├── backend/           # Node.js + Express API
│   ├── controllers/   # Route handlers
│   ├── models/        # Database models
│   ├── routes/        # API routes
│   └── server.js      # Entry point
│
└── frontend/          # React + Vite app
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── contexts/    # Global state (Theme, Auth, Language)
    │   ├── locales/     # Translations (en.json, ar.json)
    │   ├── pages/       # Page components
    │   └── App.jsx      # Main app
    └── index.html
```

## 🔑 Default Environment

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/noor-al-rahman
JWT_SECRET=noor_al_rahman_secret_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

## 🎭 Features Overview

### Pages:
- **Home:** Hero slider, features, testimonials, CTA
- **About Us:** Mission, vision, values, story
- **Our Teachers:** Mohamed Badry, Ali Abdel-Gawad profiles
- **Prices:** Basic ($50), Standard ($80), Premium ($120) plans
- **Login/Sign Up:** JWT authentication

### Teachers:
1. **Mohamed Badry**
   - Arabic & Qur'an Tutor
   - 10+ years experience
   - Al-Azhar University graduate

2. **Ali Abdel-Gawad**
   - Tajweed & Conversation Instructor
   - 8+ years experience
   - International Arabic Language Institute

### Technologies:
- **Frontend:** React 18, Vite, TailwindCSS, Framer Motion
- **Backend:** Node.js, Express, MongoDB, JWT
- **Features:** i18n (EN/AR), Dark Mode, RTL Support

## 🐛 Common Issues

### Backend won't start?
```bash
# Check if MongoDB is running
mongod

# Check port 5000
# Change PORT in .env if needed
```

### Frontend won't start?
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Check if port 3000 is available
# Vite will suggest alternate port
```

### Can't login/signup?
```bash
# Check backend console for errors
# Ensure MongoDB is connected
# Clear browser localStorage
```

## 📚 Documentation

- **Full README:** `README.md`
- **Installation Guide:** `INSTALLATION.md`
- **Deployment Guide:** `DEPLOYMENT.md`
- **Backend API:** `backend/README.md`
- **Frontend Docs:** `frontend/README.md`

## 🎉 You're Ready!

The website is now running with:
- ✅ Bilingual support (English/Arabic)
- ✅ Dark/Light theme
- ✅ JWT authentication
- ✅ Responsive design
- ✅ Beautiful UI with animations
- ✅ Quranic verse in hero slider

**Happy coding! 🌙**

---

**Need help?** Check INSTALLATION.md for detailed setup instructions.
