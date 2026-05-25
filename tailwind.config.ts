import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF7900",
        "limia-dark": "#3F403F",
        "limia-light": "#F2F2F2",
        "limia-white": "#FFFFFF",
      },
      fontFamily: {
        gilroy: ["var(--font-gilroy)", "Arial", "sans-serif"],
      },
      boxShadow: {
        "soft-orange": "0 20px 60px rgba(255, 121, 0, 0.22)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-pan": {
          "0%, 100%": { transform: "scale(1) translateX(0)" },
          "50%": { transform: "scale(1.06) translateX(-10px)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 700ms ease-out both",
        "slow-pan": "slow-pan 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
