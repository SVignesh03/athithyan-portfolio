/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAFAFA",
        "cream-light": "#FBFBF9",
        charcoal: "#1A1A1A",
        "charcoal-light": "#2A2A2A",
        "slate-muted": "#64748B",
        "sage-muted": "#6B8E6B",
        border: "#E5E5E5",
        "border-light": "#F0F0F0",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": [
          "clamp(4rem, 12vw, 10rem)",
          { lineHeight: "0.9", letterSpacing: "-0.02em" },
        ],
        "display-lg": [
          "clamp(3rem, 8vw, 6rem)",
          { lineHeight: "1", letterSpacing: "-0.02em" },
        ],
        "display-md": [
          "clamp(2rem, 5vw, 4rem)",
          { lineHeight: "1.1", letterSpacing: "-0.01em" },
        ],
      },
      spacing: {
        section: "clamp(4rem, 10vh, 8rem)",
        "section-lg": "clamp(6rem, 15vh, 12rem)",
      },
    },
  },
  plugins: [],
};
