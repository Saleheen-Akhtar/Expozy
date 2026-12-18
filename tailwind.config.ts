import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ground: {
          DEFAULT: "#313628",
          dark: "#252a1e",
        },
        action: {
          DEFAULT: "#F59E0B",
          hover: "#d97706",
        },
        frames: {
          DEFAULT: "#595358",
        },
        ink: {
          DEFAULT: "#E5E7E6",
          pure: "#0A0A09",
          soft: "#2A2826",
          muted: "#6E6962",
          faint: "#9C968D",
        },
        canvas: {
          DEFAULT: "#FAF9F6",
          subtle: "#F4F1EA",
          card: "#FFFFFF",
          muted: "#EFECE6",
        },
        brass: {
          DEFAULT: "#9C7A53",
          light: "#B8966E",
          dark: "#7A5E3E",
          subtle: "rgba(156, 122, 83, 0.15)",
        },
        border: {
          subtle: "#EAE6DF",
          strong: "#D6D0C5",
        },
      },
      fontFamily: {
        display: ["Anton", "Syne", "sans-serif"],
        sans: ["Inter", "-apple-system", "sans-serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
