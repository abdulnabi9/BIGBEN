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
          dark: "#050505",
          navy: "#080D1B",
          royal: "#0055A5",
          azure: "#0099DD",
          blue: "#0076BD",
          primary: "#3054FF",
          primaryHover: "#2040E0",
          amber: "#F79C29",
          orange: "#FF651F",
          orangeHover: "#E5500A",
          red: "#E91D29",
          white: "#FFFFFF",
          soft: "#F4F6FA",
          surface: "#0F172A",
          surfaceDark: "#0F172A",
          card: "#131C31",
          surfaceCard: "#131C31",
          border: "rgba(255, 255, 255, 0.10)",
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
        "hero-glow": "radial-gradient(ellipse 70% 50% at 50% -20%, rgba(0,153,221,0.24), rgba(255,255,255,0))",
        "orange-glow": "radial-gradient(ellipse 50% 40% at 80% 50%, rgba(255,101,31,0.18), rgba(255,255,255,0))",
        "hero-gradient": "linear-gradient(135deg, rgba(0, 85, 165, 0.24) 0%, rgba(8, 13, 27, 0.96) 50%, rgba(255, 101, 31, 0.18) 100%)",
        "brand-gradient": "linear-gradient(90deg, #0099DD 0%, #0055A5 45%, #F79C29 72%, #E91D29 100%)",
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
