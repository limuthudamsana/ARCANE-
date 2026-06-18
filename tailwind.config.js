/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        arcane: {
          purple: "#CBC3E3",
          glow: "#B19EEF",
          dark: "#0A0A0F",
          card: "#111118",
          border: "rgba(203, 195, 227, 0.12)",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
