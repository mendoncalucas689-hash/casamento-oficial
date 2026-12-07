/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        marfim: "#F4EDE1",
        dourado: "#9B793A",
        bordo: "#8D233D",
        rosa: "#C96783",
        ambar: "#D88A3D",
        verde: "#626C45",
        marrom: "#51462F",
      }
    },
  },
  plugins: [],
}