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
        // Warm light surfaces (matched to the Codexa logo)
        paper: "#faf4ef",
        cloud: "#ffffff",
        // Text
        ink: "#1f1016",
        slate: "#5c4a52",
        muted: "#9c8991",
        line: "rgba(60,20,35,0.10)",
        // Brand palette: maroon → red → orange
        royal: "#a01b3f",    // primary maroon
        violet: "#c42a54",   // raspberry
        electric: "#de4a3e", // warm red
        cyan: "#f2911e",     // orange
        emerald: "#f4a72c",  // amber-gold
        pink: "#e85c6a",     // coral
        amber: "#f2911e",    // orange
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
        glow: "0 20px 60px -18px rgba(160,27,63,0.5)",
        "glow-cyan": "0 20px 60px -18px rgba(242,145,30,0.5)",
        soft: "0 24px 60px -32px rgba(90,30,45,0.32)",
        card: "0 40px 90px -50px rgba(70,20,35,0.45)",
      },
      backgroundImage: {
        "grad-brand": "linear-gradient(120deg,#a01b3f 0%,#de4a3e 45%,#f2911e 100%)",
        "grad-royal": "linear-gradient(135deg,#c42a54 0%,#a01b3f 50%,#de4a3e 100%)",
        "grad-sunset": "linear-gradient(135deg,#f2911e 0%,#e85c6a 55%,#a01b3f 100%)",
        "grad-emerald": "linear-gradient(135deg,#f2911e 0%,#f4a72c 100%)",
        "grad-candy": "linear-gradient(120deg,#f2911e,#e85c6a 40%,#c42a54 75%,#a01b3f)",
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
