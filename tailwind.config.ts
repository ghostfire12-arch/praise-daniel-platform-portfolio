import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#fbfcfb",
        ink: "#181818",
        muted: "#5d615d",
        line: "#e2e6e1",
        accent: "#c93f1d",
        glow: "#ef6a4a",
        stone: "#eef0ec"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        drift: {
          "0%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" }
        }
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        drift: "drift 2.4s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
