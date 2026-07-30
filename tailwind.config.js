/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'glass': 'rgba(45, 35, 25, 0.75)',
        'glass-light': 'rgba(255, 235, 200, 0.05)',
        'glass-border': 'rgba(212, 184, 122, 0.12)',
        'gold': {
          100: '#faf0d4',
          200: '#f0e0b8',
          300: '#e8d5a3',
          400: '#d4b87a',
          500: '#c9a96e',
          600: '#b8976a',
          700: '#9a7d50',
        },
        'amber': {
          400: '#d4903c',
          500: '#c47d2e',
          600: '#a86920',
        },
        'copper': {
          400: '#c87d50',
          500: '#b06a3c',
        },
        'wine': {
          400: '#8b3a4a',
          500: '#6b2a3a',
          600: '#4a1a2a',
        },
        'dark': {
          950: '#0c0a08',
          900: '#12100c',
          850: '#1a1610',
          800: '#221e16',
          700: '#332c20',
          600: '#443a2a',
        },
        'accent': {
          wine: '#8b3a4a',
          amber: '#d4903c',
        }
      },
      fontFamily: {
        'serif': ['Cinzel', 'Cormorant Garamond', 'Playfair Display', 'Noto Sans SC', 'serif'],
        'sans': ['Inter', 'Noto Sans SC', 'sans-serif'],
        'chinese': ['Noto Sans SC', 'sans-serif'],
        'display': ['Cinzel', 'serif'],
        'body': ['Cormorant Garamond', 'Inter', 'sans-serif'],
      },
      backdropBlur: {
        'glass': '20px',
        'glass-heavy': '40px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2.5s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.5s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'flicker': 'flicker 3s ease-in-out infinite',
        'pulse-warm': 'pulseWarm 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(201, 169, 110, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(201, 169, 110, 0.4)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '5%': { opacity: '0.85' },
          '10%': { opacity: '0.95' },
          '15%': { opacity: '0.8' },
          '20%': { opacity: '1' },
          '50%': { opacity: '0.9' },
          '55%': { opacity: '1' },
        },
        pulseWarm: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
