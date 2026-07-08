/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#070606",
        charcoal: "#151515",
        ember: "#7d1218",
        oxblood: "#3d090c",
        legacyGold: "#d4a64a",
        mutedGold: "#8c6a2f",
        steel: "#9fa3a5",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "serif"],
      },
      boxShadow: {
        legacy: "0 0 60px rgba(212, 166, 74, 0.22), 0 0 120px rgba(125, 18, 24, 0.18)",
      },
      animation: {
        sweep: "sweep 8s ease-in-out infinite",
        drift: "drift 18s linear infinite",
        rise: "rise 900ms ease-out both",
        pulseGlow: "pulseGlow 5s ease-in-out infinite",
      },
      keyframes: {
        sweep: {
          "0%, 100%": { transform: "translateX(-110%) rotate(16deg)", opacity: "0" },
          "30%, 58%": { opacity: "0.52" },
          "70%": { transform: "translateX(110%) rotate(16deg)", opacity: "0" },
        },
        drift: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-64px, 64px, 0)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.035)" },
        },
      },
    },
  },
  plugins: [],
};
