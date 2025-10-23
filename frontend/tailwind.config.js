/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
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
      },
      fontFamily: {
        arabic: ['Amiri', 'serif'],
        english: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
