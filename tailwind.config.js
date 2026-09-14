/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FDF6E3", // кремовый
        secondary: "#5D4037", // шоколадный
        accent: "#0E6E6A", // тёмная бирюза под мятный фон
      },
    },
  },
  plugins: [],
};
