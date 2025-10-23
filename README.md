# Noor Al-Rahman Academy

A modern, bilingual educational website for teaching children the Qur'an and Arabic language in non-Arabic-speaking countries.

![Noor Al-Rahman Academy](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)

## ✨ Features

### 🌐 Core Features
- **Fully Bilingual**: Seamless switching between Arabic and English with complete RTL support
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Responsive Design**: Mobile-first design that works on all devices
- **Authentication**: JWT-based secure authentication system
- **Modern UI**: Built with React, TailwindCSS, and Framer Motion animations

### 📚 Pages
1. **Home**: Engaging hero slider, features showcase, testimonials, and CTA sections
2. **About Us**: Mission, vision, story, and core values
3. **Our Teachers**: Profiles of Mohamed Badry and Ali Abdel-Gawad with credentials
4. **Course Prices**: Three-tier pricing plans with detailed features
5. **Login/Sign Up**: Secure authentication pages with form validation

### 🎨 Design Highlights
- Beautiful hero slider with Quranic verse slide
- Kid-friendly color schemes and typography
- Smooth animations and transitions
- Accessible design with proper ARIA labels
- Professional gradient backgrounds

## 🚀 Tech Stack

### Frontend
- **React 18.2**: Modern component-based UI
- **Vite**: Lightning-fast build tool
- **TailwindCSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **React i18next**: Internationalization
- **Framer Motion**: Smooth animations
- **Lucide React**: Beautiful icon library
- **Axios**: HTTP client

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configurations:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/noor-al-rahman
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🎯 Usage

### Running the Application

1. **Start MongoDB** (if using local installation):
```bash
mongod
```

2. **Start Backend** (in backend directory):
```bash
npm run dev
```

3. **Start Frontend** (in frontend directory):
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

## 🌍 Internationalization

The application supports full bilingual functionality:

- **English (en)**: Default language
- **Arabic (ar)**: Full RTL support

Translation files located in:
- `frontend/src/locales/en.json`
- `frontend/src/locales/ar.json`

## 🔐 Authentication

The application uses JWT-based authentication:

1. **Sign Up**: Create a new account with name, email, and password
2. **Login**: Access your account with email and password
3. **Logout**: Securely end your session
4. **Protected Routes**: Automatic token management

### API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

## 🎨 Theme System

The application features a comprehensive theme system:

- **Light Mode**: Clean, bright interface
- **Dark Mode**: Eye-friendly dark interface
- **Automatic Persistence**: Theme preference saved in localStorage
- **Smooth Transitions**: Animated theme switching

## 📱 Responsive Design

Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎭 Features Showcase

### Hero Slider
- 4 slides including Quranic verse
- Auto-play with manual controls
- Beautiful gradient overlays
- Responsive images

### Teachers Section
- **Mohamed Badry**: Arabic & Qur'an Tutor (10+ years)
- **Ali Abdel-Gawad**: Tajweed & Conversation (8+ years)

### Pricing Plans
- **Basic**: $50/month - 2 classes/week
- **Standard**: $80/month - 3 classes/week (Most Popular)
- **Premium**: $120/month - 5 classes/week

## 🔧 Configuration

### TailwindCSS Custom Theme

Colors:
- **Primary**: Green shades (#10b981, #059669, #047857)
- **Accent**: Orange/Gold shades (#f59e0b, #d97706, #b45309)

Fonts:
- **English**: Inter (sans-serif)
- **Arabic**: Amiri (serif)

## 📂 Project Structure

```
noor-al-rahman/
├── backend/
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── HeroSlider.jsx
│   │   ├── contexts/
│   │   │   ├── ThemeContext.jsx
│   │   │   ├── AuthContext.jsx
│   │   │   └── LanguageContext.jsx
│   │   ├── locales/
│   │   │   ├── en.json
│   │   │   └── ar.json
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Teachers.jsx
│   │   │   ├── Prices.jsx
│   │   │   ├── Login.jsx
│   │   │   └── SignUp.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── i18n.js
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🚢 Deployment

### Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Backend (Render/Heroku)
1. Push code to GitHub
2. Connect repository to Render/Heroku
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`

## 🔒 Security

- Password hashing with bcryptjs
- JWT token-based authentication
- HTTP-only cookies (optional implementation)
- Input validation
- CORS configuration
- Environment variables for sensitive data

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Developed for Noor Al-Rahman Academy

## 📧 Contact

For questions or support, please contact us through the website.

## 🙏 Acknowledgments

- Icons by Lucide React
- Images from Unsplash
- Fonts: Google Fonts (Amiri, Inter)
- Quranic verse: Surah Taha 20:114

---

**May Allah bless your learning journey! 🌙**
