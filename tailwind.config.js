/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0b1116',
          2: '#0f171e',
          3: '#141e26',
        },
        sky: {
          DEFAULT: '#5ec8f2',
          soft: '#a9e6fc',
          deep: '#0e7ea8',
        },
        brand: {
          50: '#EFF9FF', 100: '#DEF2FF', 200: '#B6E7FF', 300: '#75D6FF',
          400: '#2CC2FF', 500: '#0095FF', 600: '#0284C7', 700: '#0369A1',
          800: '#075985', 900: '#0C4A6E',
        },
        navy: {
          700: '#1B3A63', 800: '#0F294A', 900: '#081A33', 950: '#050F20',
        },
        gold: {
          300: '#FDE047', 400: '#FACC15', 500: '#EAB308', 600: '#CA8A04',
        },
        whatsapp: { DEFAULT: '#25D366', dark: '#1DA851' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Iowan Old Style', 'Georgia', 'serif'],
        display: ['Fraunces', 'Outfit', 'Inter', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 34px rgba(2, 132, 199, 0.10)',
      },
    },
  },
  plugins: [],
}