import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fdfaf5",
          100: "#faf3e7",
          200: "#f5e8d0",
          300: "#edd9b5",
          400: "#e2c48e",
          500: "#d4a96a",
          600: "#b8894a",
          700: "#9a6e38",
          800: "#7d5830",
          900: "#664929",
        },
        warm: {
          50: "#faf7f4",
          100: "#f3ece3",
          200: "#e8d8c5",
          300: "#d9bfa0",
          400: "#c8a07a",
          500: "#b8845a",
          600: "#a06b45",
          700: "#855539",
          800: "#6e4530",
          900: "#5a3928",
        },
        charcoal: {
          50: "#f5f5f4",
          100: "#e8e7e5",
          200: "#d2d0cc",
          300: "#b4b0aa",
          400: "#928d85",
          500: "#78736b",
          600: "#635e57",
          700: "#524e48",
          800: "#45413c",
          900: "#2c2a26",
          950: "#1a1815",
        },
        olive: {
          100: "#f1f3ec",
          200: "#dde3d2",
          300: "#c2cdb0",
          400: "#a3b388",
          500: "#869a67",
          600: "#6b7d4e",
          700: "#56643e",
          800: "#465134",
          900: "#3c452d",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      boxShadow: {
        card: "0 2px 20px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
        "card-hover":
          "0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
        warm: "0 4px 24px rgba(180,137,74,0.18)",
      },
      backgroundImage: {
        "warm-gradient":
          "linear-gradient(135deg, #fdfaf5 0%, #f5e8d0 50%, #fdfaf5 100%)",
        "hero-gradient":
          "linear-gradient(to right, rgba(253,250,245,1) 0%, rgba(253,250,245,0.9) 50%, rgba(253,250,245,0) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
