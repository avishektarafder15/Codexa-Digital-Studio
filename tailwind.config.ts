import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // Light surfaces
        paper: "#f5f4ff",
        cloud: "#ffffff",
        // Text
        ink: "#141334",
        slate: "#4b4f7a",
        muted: "#8a8fbb",
        line: "rgba(20,18,60,0.09)",
        // Vivid brand accents
        royal: "#7c3aed",
        violet: "#a855f7",
        electric: "#3b82f6",
        cyan: "#06b6d4",
        emerald: "#10b981",
        pink: "#ec4899",
        amber: "#f59e0b",
      },
      fontFamily: {
        display: ["var(--font-space)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      fontSize: {
        mega: ["clamp(3rem, 11vw, 11rem)", { lineHeight: "0.9", letterSpacing: "-0.04em" }],
        hero: ["clamp(2.75rem, 8vw, 8.5rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        display: ["clamp(2.4rem, 6.5vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        glow: "0 20px 60px -18px rgba(124,58,237,0.55)",
        "glow-cyan": "0 20px 60px -18px rgba(6,182,212,0.5)",
        soft: "0 24px 60px -32px rgba(70,40,140,0.35)",
        card: "0 40px 90px -50px rgba(50,30,110,0.5)",
      },
      backgroundImage: {
        "grad-brand": "linear-gradient(120deg,#7c3aed 0%,#3b82f6 45%,#06b6d4 100%)",
        "grad-royal": "linear-gradient(135deg,#a855f7 0%,#7c3aed 50%,#3b82f6 100%)",
        "grad-sunset": "linear-gradient(135deg,#ec4899 0%,#a855f7 55%,#3b82f6 100%)",
        "grad-emerald": "linear-gradient(135deg,#06b6d4 0%,#10b981 100%)",
        "grad-candy": "linear-gradient(120deg,#f59e0b,#ec4899 40%,#a855f7 75%,#3b82f6)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(4deg)" },
        },
        drift: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(6%,-8%) scale(1.12)" },
          "66%": { transform: "translate(-7%,5%) scale(0.94)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
        "spin-slow": "spin-slow 26s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
