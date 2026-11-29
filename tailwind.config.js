/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FDFBF7",
        peach: "rgb(var(--color-peach) / <alpha-value>)",
        butter: "rgb(var(--color-butter) / <alpha-value>)",
        terracotta: "rgb(var(--color-terracotta) / <alpha-value>)",
        brown: "rgb(var(--color-brown) / <alpha-value>)",
        "brown-soft": "rgb(var(--color-brown-soft) / <alpha-value>)",
        sage: "rgb(var(--color-sage) / <alpha-value>)"
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 70px rgba(61, 49, 43, 0.08)"
      },
      animation: {
        "blob-drift": "blob-drift 16s ease-in-out infinite alternate",
        ticker: "ticker 30s linear infinite",
        "float-slow": "float-slow 7s ease-in-out infinite"
      },
      keyframes: {
        "blob-drift": {
          "0%": { transform: "translate3d(0, 0, 0) rotate(-8deg) scale(1)" },
          "100%": { transform: "translate3d(22px, -18px, 0) rotate(12deg) scale(1.08)" }
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(-2deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" }
        }
      }
    }
  },
  plugins: []
};
