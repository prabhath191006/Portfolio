/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0f1c', // Deep dark blue background
        card: 'rgba(17, 25, 40, 0.75)',
        cardBorder: 'rgba(255, 255, 255, 0.125)',
        primary: '#3b82f6', // Blue-500
        secondary: '#8b5cf6', // Violet-500
      }
    },
  },
  plugins: [],
}
