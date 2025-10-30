/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "2rem",
      },
    },
    extend: {
      colors: {
        brand: {
          50: "#fff8e6",
          100: "#fff1cc",
          200: "#ffd999",
          300: "#ffc266",
          400: "#ffab33",
          500: "#ff9900", // primary accent used in UI
          600: "#e68a00",
          700: "#b36a00",
          800: "#804b00",
          900: "#4d2b00",
        },
        nav: {
          DEFAULT: "#131921",
          dark: "#0f1720",
        },
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        xl: "1rem",
      },
      boxShadow: {
        "elevate-sm": "0 6px 18px rgba(16, 24, 40, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
