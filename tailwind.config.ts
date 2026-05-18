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
        obsidian: "#07090f",
        ink: "#0d1117",
        panel: "#111827",
        panel2: "#161b25",
        line: "rgba(255,255,255,0.1)",
        teal: "#00C9B1",
        amber: "#F59E0B",
        violet: "#A855F7",
        sky: "#38BDF8",
        text: "#E2E8F0",
        muted: "#94A3B8",
        dim: "#64748B"
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        body: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(0, 201, 177, 0.18)",
        amber: "0 0 70px rgba(245, 158, 11, 0.14)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 20% 10%, rgba(0,201,177,.16), transparent 30%), radial-gradient(circle at 80% 0%, rgba(245,158,11,.12), transparent 28%), linear-gradient(180deg, #07090f 0%, #0b0f16 58%, #07090f 100%)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(12px,-16px,0)" }
        }
      },
      animation: {
        scan: "scan 5s linear infinite",
        drift: "drift 9s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
