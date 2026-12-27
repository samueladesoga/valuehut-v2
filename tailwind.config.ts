import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-custom": "var(--gradient-custom)",
        "hero-image1": "url('/images/hero-sm.png')",
        "hero-image2": "url('/images/hero.png')",
      },
      container: {
        center: true,
        screens: {
          "2xl": "1320px",
        },
      },

      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        fill: {
          "brand-primary": "var(--Color-Fill-Brand-primary)",
          "brand-secondary": "var(--Color-Fill-Brand-secondary)",
          "neutral-strong": "var(--Color-Fill-Neutral-strong)",
          "Brand-quaternary": "var(--Color-Fill-Brand-quaternary)",
        },
      },
      fontFamily: {
        primary: ["var(--font-primary)", "sans-serif"],
        secondary: ["var(--font-secondary)", "sans-serif"],
      },
      fontSize: {
        "2xs": ["12px", { lineHeight: "18px" }],
        xs: ["14px", { lineHeight: "21px" }],
        sm: ["16px", { lineHeight: "24px" }],
        base: ["18px", { lineHeight: "27px" }],
        lg: ["19px", { lineHeight: "28.5px" }],
        xl: ["21px", { lineHeight: "31.5px" }],
        "2xl": ["23px", { lineHeight: "34.5px" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["26px", { lineHeight: "39px" }],
        "5xl": ["29px", { lineHeight: "43.5px" }],
        "6xl": ["31px", { lineHeight: "40.3px" }],
        "7xl": ["47px", { lineHeight: "51.7px" }],
        "8xl": ["54px", { lineHeight: "70.2px" }],
        "9xl": ["60px", { lineHeight: "78px" }],
      },
      textColor: {
        main: "var(--Color-Text-Main)",
        secondary: "var(--Color-Text-Secondary)",
        body: "var(--Color-Text-Body)",
        accentmain: "var(--Color-Text-accentMain)",
        accentsecondary: "var(--Color-Text-accentSecondary)",
      },
      animation: {
        scroll: "scroll 40s linear infinite",
        "logo-marquee": "logo-marquee 20s linear infinite",
      },
      keyframes: {
        "logo-marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-250px * 14))" },
        },
        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
    },
  },
  safelist: [
    "bg-fill-brand-primary",
    "bg-fill-brand-secondary",
    "bg-fill-neutral-strong",
    "bg-fill-Brand-quaternary",
  ],
  plugins: [],
} satisfies Config;
