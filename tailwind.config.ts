import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B1120",
        surface: {
          DEFAULT: "#0F172A",
          raised: "#111C33",
        },
        primary: {
          DEFAULT: "#38BDF8",
          foreground: "#04121F",
        },
        accent: {
          DEFAULT: "#06B6D4",
        },
        success: {
          DEFAULT: "#10B981",
        },
        foreground: "#F8FAFC",
        muted: "#CBD5E1",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          "var(--font-sora)",
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(56, 189, 248, 0.45)",
        "glow-lg": "0 0 80px -20px rgba(6, 182, 212, 0.55)",
        card: "0 24px 60px -30px rgba(2, 6, 23, 0.9)",
      },
      backgroundImage: {
        "gradient-radial":
          "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "1" },
        },
        "page-enter": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "float-slow": "float-slow 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "page-enter": "page-enter 0.5s cubic-bezier(0.16, 1, 0.3, 1) backwards",
        "shimmer": "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
