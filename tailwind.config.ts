import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Outfit", "sans-serif"],
        mono: ["'Fira Code'", "monospace"],
      },
      colors: {
        "emerald": {
          "400": "#34d399",
          "500": "#10b981",
        },
        "cyan": {
          "400": "#38bdf8",
          "500": "#06b6d4",
        },
      },
    },
  },
  plugins: [],
};

export default config;
