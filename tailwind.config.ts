import type { Config } from "tailwindcss";

export default {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--sd-primary)",
        'primary-foreground': "var(--sd-primary-foreground)",
        card: "var(--card)",
        'card-foreground': "var(--card-foreground)",
        'muted-foreground': "var(--muted-foreground)",
        input: "var(--input)",
        ring: "var(--ring)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
} satisfies Config;
