/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'glass': 'rgba(30, 30, 30, 0.7)',
        'gold': {
          400: '#d4b87a',
          500: '#c9a96e',
          600: '#b8976a',
        },
        'dark': {
          900: '#121212',
          800: '#1a1a1a',
          700: '#2a2a2a',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'chinese': ['Noto Sans SC', 'sans-serif'],
      },
      backdropBlur: {
        'glass': '10px',
      }
    },
  },
  plugins: [],
}
