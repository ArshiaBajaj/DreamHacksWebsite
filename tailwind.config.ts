import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: "#0a1a2e",
        gold: {
          DEFAULT: "#D4A853",
          light: "#E8C97A",
          dark: "#B8923F",
        },
        turquoise: {
          DEFAULT: "#2EC4B6",
          deep: "#1A8A7F",
        },
        sand: "#F5E6C8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.25em",
        wide: "0.15em",
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-chest": "float-chest 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "float-chest": {
          "0%, 100%": { transform: "translateY(0px) rotate(-2deg)" },
          "50%": { transform: "translateY(-8px) rotate(2deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
