/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3A7BFF',
        secondary: {
          purple: '#8B5CF6',
          orange: '#F59E0B',
          red: '#EF4444',
          green: '#10B981'
        }
      }
    },
  },
  plugins: [],
}