import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          bg: "#16302B",
          deep: "#0F211D",
        },
        paper: {
          DEFAULT: "#FAF7F0",
          line: "#DAD2BE",
        },
        pen: {
          red: "#C4432B",
        },
        marigold: {
          DEFAULT: "#E8A33D",
          dim: "#B8853A",
          light: "#F0B555",
        },
        text: {
          soft: "#E7E9E4",
          dim: "#9BAAA4",
          paper: "#262420",
        },
      },
      fontFamily: {
        display: ["'Special Elite'", "cursive"],
        sans: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.3s ease",
      },
    },
  },
  plugins: [],
};

export default config;
