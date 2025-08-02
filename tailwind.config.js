/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#0A0A0A",
          100: "#121212",
          200: "#1E1E1E",
          300: "#2D2D2D",
        },
        gold: {
          DEFAULT: "#D4AF37",
          100: "#F2E8C9",
          200: "#E5CB6F",
          300: "#C4A636",
          400: "#9E8529",
        },
        gray: {
          DEFAULT: "#A9A9A9",
          100: "#F5F5F5",
          200: "#E0E0E0",
          300: "#BCBCBC",
          400: "#8D8D8D",
          500: "#696969",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2.5s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-50px)" },
        },
      },
      blur: {
        "3xl": "64px",
        "100px": "100px",
      },
      float: {
        "0%, 100%": { transform: "translateY(0)" },
        "50%": { transform: "translateY(-10px)" },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
