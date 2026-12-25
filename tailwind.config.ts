import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        "paper-deep": "rgb(var(--paper-deep-rgb) / <alpha-value>)",
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-ink": "rgb(var(--accent-ink-rgb) / <alpha-value>)",
        "accent-bright": "rgb(var(--accent-bright-rgb) / <alpha-value>)",
        panel: "rgb(var(--panel-rgb) / <alpha-value>)",
        "panel-soft": "rgb(var(--panel-soft-rgb) / <alpha-value>)",
        "on-panel": "rgb(var(--on-panel-rgb) / <alpha-value>)",
        "on-panel-muted": "rgb(var(--on-panel-muted-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        mono: ["var(--font-ibm-mono)", "SFMono-Regular", "Consolas", "monospace"],
      },
      maxWidth: {
        site: "1480px",
      },
    },
  },
  plugins: [],
} satisfies Config;
