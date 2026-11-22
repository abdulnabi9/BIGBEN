import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#050505",
          navy: "#080D1B",
          primary: "#3054FF",
          primaryHover: "#2040E0",
          orange: "#FF651F",
          orangeHover: "#E5500A",
          white: "#FFFFFF",
          soft: "#F4F6FA",
          surfaceDark: "#0F172A",
          surfaceCard: "#131C31",
          borderDark: "rgba(255, 255, 255, 0.08)",
          borderLight: "rgba(0, 0, 0, 0.08)",
          textLight: "#FFFFFF",
          textMuted: "#94A3B8",
          textDark: "#0F172A",
          textDarkMuted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-instrument-sans)", "var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(ellipse 70% 50% at 50% -20%, rgba(48,84,255,0.28), rgba(255,255,255,0))",
        "orange-glow": "radial-gradient(ellipse 50% 40% at 80% 50%, rgba(255,101,31,0.15), rgba(255,255,255,0))",
        "card-gradient": "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
        "liquid-glass": "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
