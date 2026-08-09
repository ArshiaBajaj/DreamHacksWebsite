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
        adventure: {
          sky: "#E8F7FC",
          ocean: "#00B4D8",
          "ocean-deep": "#0077B6",
          sand: "#FFF8F0",
          sun: "#FFB703",
          coral: "#FF6B6B",
          palm: "#2D6A4F",
          ink: "#1A3A4A",
          muted: "#5C7A8A",
        },
      },
      backgroundImage: {
        "adventure-sky": "linear-gradient(180deg, #87CEEB 0%, #E8F7FC 40%, #FFF8F0 100%)",
        "adventure-ocean": "linear-gradient(180deg, #48CAE4 0%, #00B4D8 50%, #0077B6 100%)",
        "adventure-sun": "linear-gradient(135deg, #FFD60A 0%, #FFB703 100%)",
      },
      boxShadow: {
        adventure: "0 12px 40px rgba(0, 119, 182, 0.15)",
        card: "0 8px 24px rgba(26, 58, 74, 0.1)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "float-slow": "float 6s ease-in-out infinite",
        wave: "wave 8s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        sway: "sway 5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        wave: {
          "0%, 100%": { transform: "translateX(0) translateY(0)" },
          "50%": { transform: "translateX(-8px) translateY(4px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
