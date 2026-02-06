import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-pink": "#fdc6d4",
        "brand-blue": "#1f35cb",
        "brand-black": "#1a1a1a",
        "brand-cream": "#f1efea",
        "brand-gold": "#F4CA78",
      },
      fontFamily: {
        sans: ["var(--font-aileron)", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
      },
      height: {
        "service-card": "450px",
      },
    },
  },
  plugins: [],
};
export default config;
