/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090d18",
        paper: "#F2F0EA",
        accent: "#6d28d9",
        slate: "#5B6470",
        line: "#E4E0D8",
        accentCode: "#8b5cf6",
        blue: "#4338ca",
        lightGreen: "#0d9488",
        green: "#059669",
        lightPurple: "#c4b5fd",
        lightBlue: "#93c5fd",
        lightBlue2: "#60a5fa",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};
