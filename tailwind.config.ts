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
        beige: "#F5F1ED",
        sage: {
          DEFAULT: "#7FA876",
          light: "#A8B5A0",
          dark: "#5D8454",
        },
        "off-white": "#FAFAF8",
        gray: {
          light: "#E8E6E3",
          medium: "#9B9895",
          dark: "#5A5856",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(26, 26, 26, 0.06)",
        md: "0 4px 12px rgba(26, 26, 26, 0.08)",
        lg: "0 8px 24px rgba(26, 26, 26, 0.12)",
        xl: "0 16px 48px rgba(26, 26, 26, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
