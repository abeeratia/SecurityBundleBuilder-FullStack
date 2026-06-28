/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B0D10',
        secondary: '#4E2FD2',
        background: '#EDF4FF',
        'text-primary': '#0B0D10',
        'text-secondary': '#484848',
        'border-default': '#E5E7EB',
        'price-red': '#E13B26',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
