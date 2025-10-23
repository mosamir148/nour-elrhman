# 🚀 Installation Guide - Noor Al-Rahman Academy

Complete step-by-step guide to get the Noor Al-Rahman Academy website running on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.0.0 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for cloning)

### Verify Installation

```bash
node --version    # Should show v16.0.0 or higher
npm --version     # Should show 8.0.0 or higher
mongod --version  # Should show version 5.0 or higher
```

## 📥 Step 1: Get the Code

Navigate to the project directory:
```bash
cd d:\work\Perfume5-main\noor-al-rahman
```

## 🗄️ Step 2: Setup MongoDB

### Option A: Local MongoDB

1. **Start MongoDB Service:**

   **Windows:**
   ```bash
   # Start MongoDB as a service (if installed as service)
   net start MongoDB
   
   # Or run manually
   mongod
   ```

   **macOS (with Homebrew):**
   ```bash
   brew services start mongodb-community
   ```

   **Linux:**
   ```bash
   sudo systemctl start mongod
   ```

2. **Verify MongoDB is running:**
   ```bash
   # In a new terminal
   mongosh
   # You should see MongoDB shell
   ```

### Option B: MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

## 🔧 Step 3: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   # Copy the example file
   copy .env.example .env
   ```

4. **Edit `.env` file with your settings:**
   
   Open `.env` in your text editor and update:
   
   ```env
   PORT=5000
   
   # For Local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/noor-al-rahman
   
   # For MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/noor-al-rahman?retryWrites=true&w=majority
   
   JWT_SECRET=your_super_secret_key_change_this_in_production_123456
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   🚀 Server running on port 5000
   ✅ MongoDB connected successfully
   ```

## 🎨 Step 4: Frontend Setup

1. **Open a NEW terminal** (keep backend running)

2. **Navigate to frontend directory:**
   ```bash
   cd d:\work\Perfume5-main\noor-al-rahman\frontend
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   VITE v5.0.8  ready in 1234 ms
   
   ➜  Local:   http://localhost:3000/
   ➜  Network: use --host to expose
   ```

5. **Open your browser:**
   
   Navigate to: `http://localhost:3000`

## ✅ Step 5: Verify Everything Works

### Test the Application:

1. **Homepage loads correctly** ✓
2. **Hero slider is animated** ✓
3. **Click language button (العربية/English)** - Text and direction should change ✓
4. **Click theme button (🌙/☀️)** - Colors should switch ✓
5. **Navigate to all pages:**
   - Home ✓
   - About Us ✓
   - Our Teachers ✓
   - Course Prices ✓

### Test Authentication:

1. **Sign Up:**
   - Click "Login" button
   - Click "Sign up here"
   - Enter: Name, Email, Password
   - Should redirect to homepage with "Welcome, [Name]!" message

2. **Logout:**
   - Click "Logout" button
   - Should return to logged out state

3. **Login:**
   - Click "Login"
   - Enter email and password from sign up
   - Should login successfully

## 🐛 Troubleshooting

### Backend won't start

**Problem:** `MongoServerError: connect ECONNREFUSED`
**Solution:** 
- Ensure MongoDB is running: `mongod`
- Check if MongoDB port 27017 is accessible
- Try restarting MongoDB service

**Problem:** `Port 5000 already in use`
**Solution:**
- Change PORT in `.env` to 5001 or another available port
- Or kill the process using port 5000

### Frontend won't start

**Problem:** `Port 3000 already in use`
**Solution:**
- Vite will automatically suggest another port (like 3001)
- Or stop the other process using port 3000

**Problem:** `Cannot connect to backend API`
**Solution:**
- Ensure backend is running on port 5000
- Check vite.config.js proxy settings
- Clear browser cache

### Authentication doesn't work

**Problem:** Login/Signup returns error
**Solution:**
- Check backend console for errors
- Ensure MongoDB is connected
- Verify JWT_SECRET is set in backend `.env`
- Check browser console for error messages

### Dark mode doesn't persist

**Problem:** Theme resets on page refresh
**Solution:**
- Check browser localStorage (DevTools > Application > Local Storage)
- Ensure localStorage is not disabled
- Try clearing localStorage and setting theme again

### Language switcher not working

**Problem:** Text doesn't change or direction stays LTR
**Solution:**
- Check browser console for errors
- Verify translation files exist (en.json, ar.json)
- Clear browser cache
- Check localStorage for 'language' key

## 📦 Production Build

### Build Frontend:
```bash
cd frontend
npm run build
```

Output will be in `frontend/dist/` directory.

### Start Backend in Production:
```bash
cd backend
# Set NODE_ENV=production in .env
npm start
```

## 🌐 Port Reference

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| Backend API | 5000 | http://localhost:5000 |
| MongoDB | 27017 | mongodb://localhost:27017 |

## 🔑 Default Test Account

After successful installation, create a test account:

```
Name: Test User
Email: test@example.com
Password: test123
```

## 📞 Need Help?

If you encounter issues:

1. Check error messages in terminal/console
2. Review this guide carefully
3. Check README.md for additional information
4. Verify all prerequisites are installed correctly
5. Ensure all dependencies are installed (`npm install`)

## 🎉 Success!

If you see the homepage with:
- Beautiful hero slider
- Navigation working
- Theme toggle working
- Language switch working
- Authentication working

**Congratulations! The Noor Al-Rahman Academy website is now running! 🌙**

---

**Next Steps:**
- Explore all pages
- Test authentication flow
- Try both languages (English/Arabic)
- Test dark/light modes
- View on mobile device (responsive design)
