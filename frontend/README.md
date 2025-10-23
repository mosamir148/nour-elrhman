# Noor Al-Rahman Academy - Frontend

Modern, bilingual React application for the Noor Al-Rahman Academy educational platform.

## ✨ Features

- **Fully Bilingual**: Arabic and English with automatic RTL/LTR support
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Responsive Design**: Mobile-first approach
- **Modern UI**: TailwindCSS and Framer Motion animations
- **JWT Authentication**: Secure login and registration
- **Hero Slider**: Beautiful image slider with Quranic verse
- **Teacher Profiles**: Mohamed Badry and Ali Abdel-Gawad
- **Pricing Plans**: Three-tier pricing structure
- **Context API**: Global state management for theme, auth, and language

## 🛠️ Tech Stack

- **React 18.2**: UI library
- **Vite**: Build tool and dev server
- **React Router DOM**: Client-side routing
- **TailwindCSS**: Utility-first CSS framework
- **React i18next**: Internationalization
- **Framer Motion**: Animation library
- **Axios**: HTTP client
- **Lucide React**: Icon library

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🎯 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Main navigation with theme/language toggles
│   ├── Footer.jsx           # Footer with social links
│   └── HeroSlider.jsx       # Homepage hero slider
├── contexts/
│   ├── ThemeContext.jsx     # Dark/Light mode management
│   ├── AuthContext.jsx      # User authentication state
│   └── LanguageContext.jsx  # Language and RTL/LTR switching
├── locales/
│   ├── en.json              # English translations
│   └── ar.json              # Arabic translations
├── pages/
│   ├── Home.jsx             # Landing page
│   ├── About.jsx            # About us page
│   ├── Teachers.jsx         # Teachers profiles
│   ├── Prices.jsx           # Pricing plans
│   ├── Login.jsx            # Login page
│   └── SignUp.jsx           # Registration page
├── App.jsx                  # Main app component
├── main.jsx                 # App entry point
├── i18n.js                  # i18next configuration
└── index.css                # Global styles and Tailwind imports
```

## 🌐 Pages

### Home
- Hero slider with 4 slides (including Quranic verse)
- Welcome section
- Features showcase (4 key features)
- Testimonials (3 customer reviews)
- Call-to-action section

### About Us
- Mission statement with visuals
- Vision section
- Academy story
- Core values (6 values)
- CTA section

### Our Teachers
- Mohamed Badry (Arabic & Qur'an Tutor)
- Ali Abdel-Gawad (Tajweed & Conversation)
- Experience and specialties
- Why learn with us section

### Course Prices
- Basic Plan: $50/month
- Standard Plan: $80/month (Most Popular)
- Premium Plan: $120/month
- FAQ section
- Payment methods

### Authentication
- Login page with email/password
- Sign up page with name/email/password/confirm
- Form validation
- Error handling
- JWT token management

## 🎨 Theme Configuration

### Colors
```javascript
primary: {
  light: '#10b981',
  DEFAULT: '#059669',
  dark: '#047857'
},
accent: {
  light: '#f59e0b',
  DEFAULT: '#d97706',
  dark: '#b45309'
}
```

### Fonts
- **English**: Inter (Google Fonts)
- **Arabic**: Amiri (Google Fonts)

## 🌍 Internationalization

### Usage
```jsx
import { useTranslation } from 'react-i18next';

function Component() {
  const { t } = useTranslation();
  return <h1>{t('nav.home')}</h1>;
}
```

### Language Toggle
```jsx
import { useLanguage } from '../contexts/LanguageContext';

function Component() {
  const { toggleLanguage, currentLanguage, isRTL } = useLanguage();
  return <button onClick={toggleLanguage}>Switch Language</button>;
}
```

### Adding Translations
Edit `src/locales/en.json` or `src/locales/ar.json`:
```json
{
  "nav": {
    "home": "Home"
  }
}
```

## 🎭 Theme System

### Usage
```jsx
import { useTheme } from '../contexts/ThemeContext';

function Component() {
  const { isDark, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Toggle Theme</button>;
}
```

### Custom Classes
```jsx
<div className="bg-white dark:bg-gray-900">
  Light background / Dark background
</div>
```

## 🔐 Authentication

### Login
```jsx
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const { login } = useAuth();
  
  const handleLogin = async (email, password) => {
    const result = await login(email, password);
    if (result.success) {
      // Redirect to dashboard
    } else {
      // Show error message
    }
  };
}
```

### Protected Routes
```jsx
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}
```

## 📱 Responsive Design

### Breakpoints
```javascript
// Tailwind breakpoints
sm: '640px'   // Small devices
md: '768px'   // Medium devices
lg: '1024px'  // Large devices
xl: '1280px'  // Extra large devices
2xl: '1536px' // 2X large devices
```

### Example Usage
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Responsive grid */}
</div>
```

## 🎬 Animations

### Framer Motion Example
```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
1. Build project: `npm run build`
2. Drag `dist` folder to Netlify
3. Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🔧 Configuration Files

### vite.config.js
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
});
```

### tailwind.config.js
```javascript
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { /* custom colors */ },
      fontFamily: { /* custom fonts */ }
    }
  }
};
```

## 🧪 Testing

```bash
# Run linter
npm run lint
```

## 📝 Environment Variables

Create `.env` file (if needed):
```env
VITE_API_URL=http://localhost:5000
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 🤝 Contributing

1. Follow component structure
2. Use TailwindCSS for styling
3. Add translations for new text
4. Test responsive design
5. Ensure accessibility (ARIA labels)

## 📄 License

MIT License
