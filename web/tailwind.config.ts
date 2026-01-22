import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-pink": "#FFC0CB",
        "brand-blue": "#2b3dbb",
        "brand-black": "#1a1a1a",
        "brand-cream": "#f8f8f8",
        "brand-gold": "#F4CA78",
      },
    },
  },
  plugins: [],
};
export default config;
