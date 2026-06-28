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
        bg: {
          light: '#FAF9F6',
          dark: '#1A1B25'
        },
        sos: {
          DEFAULT: '#FF4D6D',
          hover: '#FF3355',
          soft: '#FFE5EC'
        },
        ai: {
          DEFAULT: '#2EC4B6',
          hover: '#26A397',
          soft: '#E8F8F7'
        },
        secondary: {
          DEFAULT: '#6C63FF',
          hover: '#5A52E5',
          soft: '#F0EFFF'
        },
        slate: {
          850: '#1e2130',
          900: '#1A1B25',
          950: '#11121A'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
        'premium-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
        'sos-glow': '0 0 30px rgba(255, 77, 109, 0.4)',
        'ai-glow': '0 0 30px rgba(46, 196, 182, 0.3)'
      }
    },
  },
  plugins: [],
}
