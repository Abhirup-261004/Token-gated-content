/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9eeff",
          500: "#1d9bf0",
          700: "#0c5a91",
          900: "#0a2540"
        }
      },
      boxShadow: {
        soft: "0 20px 50px rgba(10, 37, 64, 0.12)"
      }
    }
  },
  plugins: []
};
