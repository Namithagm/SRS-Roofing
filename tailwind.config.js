/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        espresso: { DEFAULT: '#34302D', 700: '#423D39', 600: '#4E4843' },
        taupe: { DEFAULT: '#B49A83', light: '#E9DFD4', soft: '#F1EAE2' },
        ivory: '#F4EFE8',
        sand: '#DED5CA',
        stone: '#81776D',
        card: '#FBF9F6',
      },
      fontFamily: { sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'] },
      borderRadius: { card: '12px' },
      boxShadow: { soft: '0 1px 2px rgba(52,48,45,0.04)', pop: '0 8px 24px rgba(52,48,45,0.10)' },
    },
  },
  plugins: [],
};
