/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",  // <— tells Tailwind where to look for classes
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
