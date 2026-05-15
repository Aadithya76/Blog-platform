/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#FAFAF8",
        primary: "#1A1A2E",
        secondary: "#E94560",
        text: "#2D2D2D",
        muted: "#6B7280"
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        card: "0 1px 3px rgba(0, 0, 0, 0.08)"
      }
    }
  },
  plugins: []
};
