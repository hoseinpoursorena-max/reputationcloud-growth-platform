import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#07111f",
          900: "#0b1728",
          850: "#102035",
          800: "#132844",
          700: "#1d3a61"
        },
        trust: {
          500: "#12b89b",
          600: "#0c967f",
          700: "#087765"
        },
        signal: {
          400: "#f5b84b",
          500: "#e99b20"
        }
      },
      boxShadow: {
        premium: "0 24px 80px rgba(7, 17, 31, 0.18)",
        glow: "0 0 0 1px rgba(18, 184, 155, 0.24), 0 20px 60px rgba(18, 184, 155, 0.16)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
