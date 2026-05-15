import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "surface-deep": "var(--surface-deep)",
        "surface-elevated": "var(--surface-elevated)",
        "surface-subtle": "var(--surface-subtle)",
        "surface-black": "var(--surface-black)",
        "brand-primary": "var(--brand-primary)",
        "brand-accent": "var(--brand-accent)",
        "brand-deep": "var(--brand-deep)",
        "accent-lime": "var(--accent-lime)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-tertiary": "var(--text-tertiary)",
        "text-muted": "var(--text-muted)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
        mono: "var(--font-mono)",
      },
      backgroundImage: {
        "gradient-brand": "var(--gradient-brand)",
        "gradient-hero": "var(--gradient-hero)",
      },
      boxShadow: {
        button: "var(--shadow-button)",
        card: "var(--shadow-card)",
      },
    },
  },
  plugins: [],
};

export default config;
