/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06070a",
        carbon: "#0c0f14",
        neon: {
          cyan: "#55f1ff",
          rose: "#ff4fd8",
          lime: "#b8ff5f",
          amber: "#ffcf5a"
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        glow: "0 0 40px rgba(85, 241, 255, 0.28)",
        "rose-glow": "0 0 46px rgba(255, 79, 216, 0.24)"
      },
      keyframes: {
        gradientFlow: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        gridDrift: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-48px, -48px, 0)" }
        },
        textShimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        "gradient-flow": "gradientFlow 16s ease infinite",
        "grid-drift": "gridDrift 18s linear infinite",
        "text-shimmer": "textShimmer 8s ease infinite"
      }
    }
  },
  plugins: []
};
