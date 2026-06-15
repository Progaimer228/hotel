/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hotel-bg': '#F5F2ED',
        'hotel-gold': '#8C7343',
        'hotel-dark': '#2E2E2E',
      }
    },
  },
  plugins: [],
}