/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        night: {
          950: '#050507',
          900: '#0a0a0d',
          800: '#101014',
          700: '#17171d',
          600: '#232329',
        },
        silver: {
          200: '#e8eaf0',
          300: '#c9cdd8',
          400: '#a6adbd',
          500: '#7e869a',
          600: '#565d70',
        },
        gold: {
          200: '#fff3d6',
          300: '#ffe4a3',
          400: '#f7ce68',
          500: '#e9b949',
          600: '#c7942e',
          700: '#8f6a1a',
        },
        rose: {
          glow: '#e8a1b5',
        },
      },
      boxShadow: {
        gold: '0 0 40px -8px rgba(233, 185, 73, 0.45)',
        'card-hover': '0 24px 60px -16px rgba(0, 0, 0, 0.8), 0 0 30px -10px rgba(233, 185, 73, 0.3)',
      },
    },
  },
  plugins: [],
};
