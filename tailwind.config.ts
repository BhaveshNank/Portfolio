import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0D1117",
        surface: "#1C2128",
        surface2: "#21262D",
        border: "#30363D",
        accent: "#6366F1",
        "accent-hover": "#818CF8",
        text: "#FFFFFF",
        "text-strong": "#C9D1D9",
        muted: "#8B949E",
        faint: "#6E7681",
        green: "#3FB950",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;
