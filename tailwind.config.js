/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      // Typography roles documented in README.md#typography
      fontSize: {
        meta: ["13px", { lineHeight: "20px" }],
      },
      colors: {
        body: "var(--color-body)",
        muted: "var(--color-muted)",
        primary: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },
      },
      fontFamily: {
        sans: [
          "Neue Haas Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      backgroundColor: {
        light: "rgba(250, 249, 247, 1)",
        dark: "#0f0f0f",
      },
    },
  },
  plugins: [],
};
