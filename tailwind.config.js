/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./DOT_JEANS_CO_B2B_Project/**/*.{html,js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          light: "#F5F5F5",
          charcoal: "#171717",
          grey: "#777777",
          border: "#E5E5E5",
          accent: "#0A0A0A"
        }
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        heading: ["Montserrat", "sans-serif"]
      }
    },
  },
  plugins: [],
}
