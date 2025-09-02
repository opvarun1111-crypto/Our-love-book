/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ["Poppins", "system-ui", "sans-serif"],
        script: ['"Dancing Script"', "cursive"]
      },
      colors: {
        page: {
          bg: "#FBF7F2",
          border: "#E6D8C8",
          lines: "#EADFD3"
        }
      },
      boxShadow: {
        page: "0 10px 30px rgba(0,0,0,0.12)"
      }
    },
  },
  plugins: [],
}
