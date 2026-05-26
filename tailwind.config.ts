import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#070b14",
        surface: "#0f172a",
        muted: "#1e293b",
        accent: "#60a5fa",
      },
      boxShadow: {
        glow: "0 0 24px rgba(96, 165, 250, 0.25)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s linear infinite",
        floatIn: "floatIn 500ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
