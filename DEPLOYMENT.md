# 🚀 Deployment Guide - Noor Al-Rahman Academy

This guide covers deploying your Noor Al-Rahman Academy website to production.

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Dark/Light mode working
- [ ] Language switching (Arabic/English) working
- [ ] Authentication (Login/Sign Up) working
- [ ] All pages load correctly
- [ ] Responsive design tested on mobile
- [ ] Environment variables configured
- [ ] Database ready (MongoDB Atlas)
- [ ] Code committed to Git repository

## 🗄️ Database Setup (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create new project: "Noor Al-Rahman"

### Step 2: Create Cluster

1. Click "Build a Database"
2. Choose **FREE** tier (M0)
3. Select cloud provider (AWS recommended)
4. Choose region closest to your users
5. Name cluster: "noor-al-rahman-cluster"
6. Click "Create Cluster"

### Step 3: Configure Database Access

1. Go to **Database Access** tab
2. Click "Add New Database User"
3. Authentication Method: Password
4. Username: `noor_admin`
5. Password: Generate secure password (save it!)
6. User Privileges: "Read and write to any database"
7. Click "Add User"

### Step 4: Configure Network Access

1. Go to **Network Access** tab
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your server's IP address
5. Click "Confirm"

### Step 5: Get Connection String

1. Go to **Database** tab
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Driver: Node.js
5. Copy connection string:
   ```
   mongodb+srv://noor_admin:<password>@noor-al-rahman-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. Add database name: `/noor-al-rahman` after `.net`

Final format:
```
mongodb+srv://noor_admin:YOUR_PASSWORD@noor-al-rahman-cluster.xxxxx.mongodb.net/noor-al-rahman?retryWrites=true&w=majority
```

## 🔐 Environment Variables

### Backend Production Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb+srv://noor_admin:YOUR_PASSWORD@cluster.mongodb.net/noor-al-rahman
JWT_SECRET=production_secret_key_very_long_and_random_123456789
JWT_EXPIRE=7d
NODE_ENV=production
```

**Security Note:** Generate strong JWT_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🚢 Backend Deployment (Render.com)

### Option 1: Render (Recommended)

1. **Create Render Account:**
   - Go to [Render.com](https://render.com/)
   - Sign up with GitHub

2. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select `noor-al-rahman` repository
   - Root directory: `backend`

3. **Configure Service:**
   ```
   Name: noor-al-rahman-api
   Environment: Node
   Region: Choose closest to users
   Branch: main
   Build Command: npm install
   Start Command: npm start
   ```

4. **Add Environment Variables:**
   - Click "Environment" tab
   - Add each variable:
     - `MONGODB_URI` = Your Atlas connection string
     - `JWT_SECRET` = Your generated secret
     - `JWT_EXPIRE` = 7d
     - `NODE_ENV` = production

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note your API URL: `https://noor-al-rahman-api.onrender.com`

### Option 2: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
cd backend
heroku create noor-al-rahman-api

# Set environment variables
heroku config:set MONGODB_URI="your_connection_string"
heroku config:set JWT_SECRET="your_secret"
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# Open
heroku open
```

### Verify Backend Deployment

Visit: `https://your-api-url.com/api/health`

Should return:
```json
{
  "status": "OK",
  "message": "Noor Al-Rahman API is running"
}
```

## 🎨 Frontend Deployment (Vercel)

### Option 1: Vercel (Recommended)

1. **Prepare Frontend:**
   
   Update API URL in frontend code (if needed):
   ```javascript
   // frontend/src/contexts/AuthContext.jsx
   const API_URL = import.meta.env.VITE_API_URL || '/api/auth';
   ```

2. **Create Vercel Account:**
   - Go to [Vercel.com](https://vercel.com/)
   - Sign up with GitHub

3. **Import Project:**
   - Click "Add New" → "Project"
   - Import `noor-al-rahman` repository
   - Root Directory: `frontend`

4. **Configure Project:**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

5. **Environment Variables:**
   - Add variable:
     - `VITE_API_URL` = `https://your-backend-url.com`

6. **Deploy:**
   - Click "Deploy"
   - Wait for build (2-5 minutes)
   - Get URL: `https://noor-al-rahman.vercel.app`

### Option 2: Netlify

1. **Build Project Locally:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [Netlify.com](https://www.netlify.com/)
   - Drag `dist` folder to deploy

3. **Or Use Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   cd frontend
   netlify deploy --prod
   ```

4. **Configure Environment:**
   - Site settings → Build & deploy → Environment
   - Add: `VITE_API_URL` = Your backend URL

5. **Setup Redirects:**
   
   Create `frontend/public/_redirects`:
   ```
   /api/* https://your-backend-url.com/api/:splat 200
   /* /index.html 200
   ```

### Option 3: GitHub Pages

```bash
cd frontend

# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

## 🔗 Update CORS Settings

After deploying, update backend CORS to allow your frontend domain:

```javascript
// backend/server.js
const allowedOrigins = [
  'http://localhost:3000',
  'https://noor-al-rahman.vercel.app',
  'https://your-custom-domain.com'
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
```

Redeploy backend after this change.

## 🌐 Custom Domain Setup

### Vercel Custom Domain:

1. Go to Project Settings → Domains
2. Add your domain: `www.nooralrahman.academy`
3. Follow DNS configuration instructions
4. Add DNS records at your registrar:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Render Custom Domain:

1. Go to Settings → Custom Domains
2. Add domain
3. Update DNS:
   ```
   Type: CNAME
   Name: api
   Value: your-app.onrender.com
   ```

## ✅ Post-Deployment Testing

### Test Checklist:

- [ ] Homepage loads
- [ ] All pages accessible
- [ ] Hero slider animates
- [ ] Navigation works
- [ ] Language switch works (EN ↔ AR)
- [ ] Theme toggle works (Light ↔ Dark)
- [ ] Sign up creates account
- [ ] Login works
- [ ] Logout works
- [ ] Responsive on mobile
- [ ] HTTPS certificate active
- [ ] API responses correct

### Performance Testing:

1. **Google PageSpeed Insights:**
   - Visit: https://pagespeed.web.dev/
   - Enter your URL
   - Aim for score > 90

2. **Check Mobile Responsiveness:**
   - Open in mobile browser
   - Test all features
   - Check text readability

## 📊 Monitoring

### Setup Error Tracking:

**Frontend (Sentry):**
```bash
npm install @sentry/react
```

**Backend (Sentry):**
```bash
npm install @sentry/node
```

### Monitor Uptime:

Use services like:
- UptimeRobot (free)
- Pingdom
- StatusCake

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push:

Both Vercel and Render support auto-deployment:

1. Connect GitHub repository
2. Enable auto-deploy on main branch
3. Push code:
   ```bash
   git add .
   git commit -m "Update feature"
   git push origin main
   ```
4. Deployment triggers automatically

## 🐛 Troubleshooting Deployment

### Issue: Build Fails

**Solution:**
- Check build logs
- Ensure all dependencies in package.json
- Test build locally: `npm run build`
- Check Node version compatibility

### Issue: API Connection Failed

**Solution:**
- Verify backend URL in frontend
- Check CORS settings
- Ensure environment variables set
- Test API endpoint directly

### Issue: Database Connection Error

**Solution:**
- Verify MongoDB connection string
- Check IP whitelist in Atlas
- Ensure database user has correct permissions
- Test connection string locally

### Issue: Authentication Not Working

**Solution:**
- Check JWT_SECRET is set
- Verify API URL is correct
- Check browser console for errors
- Clear localStorage and cookies

## 📈 Performance Optimization

### Frontend:

1. **Enable compression:**
   ```bash
   npm install compression
   ```

2. **Lazy load images:**
   ```jsx
   <img loading="lazy" src="..." />
   ```

3. **Code splitting:**
   ```jsx
   const About = lazy(() => import('./pages/About'));
   ```

### Backend:

1. **Enable compression:**
   ```javascript
   import compression from 'compression';
   app.use(compression());
   ```

2. **Add caching:**
   ```javascript
   app.use((req, res, next) => {
     res.set('Cache-Control', 'public, max-age=3600');
     next();
   });
   ```

## 🎉 Deployment Complete!

Your Noor Al-Rahman Academy website is now live!

**Production URLs:**
- Frontend: `https://your-frontend-url.vercel.app`
- Backend: `https://your-backend-url.onrender.com`
- Database: MongoDB Atlas

**Next Steps:**
1. Share with users
2. Monitor performance
3. Collect feedback
4. Plan updates and features
5. Regular backups of database

---

**May your educational platform bring knowledge and benefit to many! 🌙✨**
