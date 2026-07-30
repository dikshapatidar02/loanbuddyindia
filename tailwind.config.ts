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
        navy: {
          dark: "#07172e",
          medium: "#0b192c",
          royal: "#0f2b5b",
        },
        royal: {
          blue: "#0f2b5b",
        },
        blue: {
          accent: "#2563eb",
        },
        gold: {
          primary: "#d97706",
          vibrant: "#f59e0b",
          accent: "#fbbf24",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      boxShadow: {
        sm: "0 2px 8px rgba(0,0,0,0.06)",
        md: "0 8px 24px rgba(0,0,0,0.08)",
        lg: "0 12px 36px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
