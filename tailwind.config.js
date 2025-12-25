/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}", "./index.html"],
  theme: {
    extend: {
      fontFamily: {
        inika: ["Inika", "serif"],
        imprima: ["Imprima", "sans-serif"],
        inder: ["Inder", "sens-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#BD7651",
        },
        secondary: {
          DEFAULT: "#ECEBEB",
        },
        dark: {
          DEFAULT: "#1e1e1e",
          400: "#1a1a1a",
          300: "#414141",
        },
        success: {
          DEFAULT: "#349a44",
        },
        warning: {
          DEFAULT: "#ff9a00",
        },
        danger: {
          DEFAULT: "#ee2e36",
        },
      },
    },
  },
  plugins: [],
};
