import type { Config } from "tailwindcss";

// Every colour here is sampled from, or tuned to sit beside, the Sandy Buns logo.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2B1510",
        sun: "#FFC93C",
        "sun-light": "#FFE08A",
        "sun-pale": "#FFF1C4",
        sea: "#0B7A86",
        "sea-bright": "#22B3BD",
        "sea-deep": "#06434E",
        coral: "#F4693A",
        palm: "#4FA62E",
        foam: "#FFFEFA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cooper Black", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "77.5rem" },
    },
  },
  plugins: [],
};
export default config;
