/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'DM Sans', 'Segoe UI', 'sans-serif'],
        heading: ['Sora', 'Manrope', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        app: '#04060d',
      },
    },
  },
  plugins: [],
}