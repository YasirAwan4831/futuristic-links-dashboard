/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyan: "#00f5ff",
        magenta: "#ff00c8",
        green: "#0dff7a",
        amber: "#ffb700",
      },
    },
  },
  plugins: [],
}
