import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        indigo: { royal: "#0F172A", soft: "#1b2550" },
        gold: "#D4AF37",
        cream: "#F5EFE6",
        sand: "#E6C9A0",
        marigold: "#F59E0B",
        crimson: "#9B1B30",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        serif: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        deva: ["var(--font-deva)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
