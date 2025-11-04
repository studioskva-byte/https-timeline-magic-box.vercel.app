import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0a0f1f",
          neon: "#39ff14",
          mag: "#ff00ff",
          aqua: "#00ffff",
          amber: "#ffbf00"
        }
      },
      boxShadow: {
        neon: "0 0 20px rgba(57,255,20,0.5)",
        mag: "0 0 18px rgba(255,0,255,0.45)"
      },
      backgroundImage: {
        'graffiti-grid': "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0), radial-gradient(circle at 3px 3px, rgba(0,255,255,0.06) 1px, transparent 0)"
      }
    },
  },
  plugins: [],
};
export default config;
