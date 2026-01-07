/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wavee-primary': '#3B82F6',
        'wavee-secondary': '#8B5CF6',
        'wavee-accent': '#06B6D4',
      }
    },
  },
  plugins: [],
}