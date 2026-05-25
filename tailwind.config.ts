import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1440px" },
    },
    extend: {
      fontFamily: {
        sans: [
          '"SF Pro Text"',
          '"SF Pro Display"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Helvetica Neue"',
          '"PingFang SC"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        display: [
          '"SF Pro Display"',
          "system-ui",
          "-apple-system",
          '"PingFang SC"',
          "sans-serif",
        ],
      },
      fontSize: {
        // Apple 字号阶梯
        "micro": ["10px", { lineHeight: "1.3", letterSpacing: "-0.08px" }],
        "fine": ["12px", { lineHeight: "1.0", letterSpacing: "-0.12px" }],
        "caption": ["14px", { lineHeight: "1.43", letterSpacing: "-0.224px" }],
        "body": ["17px", { lineHeight: "1.47", letterSpacing: "-0.022em" }],
        "tagline": ["21px", { lineHeight: "1.19", letterSpacing: "0.231px", fontWeight: "600" }],
        "lead-airy": ["24px", { lineHeight: "1.5", fontWeight: "300" }],
        "lead": ["28px", { lineHeight: "1.14", letterSpacing: "0.196px" }],
        "display-md": ["34px", { lineHeight: "1.47", letterSpacing: "-0.374px", fontWeight: "600" }],
        "display-lg": ["40px", { lineHeight: "1.10", fontWeight: "600" }],
        "hero": ["56px", { lineHeight: "1.07", letterSpacing: "-0.28px", fontWeight: "600" }],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Apple 专属
        ink: "#1d1d1f",
        parchment: "#f5f5f7",
        pearl: "#fafafc",
        hairline: "#e0e0e0",
        "action-blue": "#0066cc",
        "focus-blue": "#0071e3",
        "sky-blue": "#2997ff",
      },
      borderRadius: {
        xs: "5px",
        sm: "8px",
        md: "11px",
        lg: "18px",
        xl: "24px",
        pill: "9999px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
