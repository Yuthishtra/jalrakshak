/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'water-blue': '#E6F7FF',
        'primary-blue': '#0B5FA5',
        'accent-blue': '#1E88E5',
        'success': '#3CB371',
        'warning': '#FFB300',
        'danger': '#E53935'
      }
    },
  },
  plugins: [],
}