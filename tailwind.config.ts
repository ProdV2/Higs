import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        paper: "var(--paper)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        classic: "var(--classic)",
        infused: "var(--infused)",
        nicNavy: "var(--nicNavy)",
        nicPlus: "var(--nicPlus)",
      },
      boxShadow: {
        elev1: "var(--shadow1)",
        elev2: "var(--shadow2)",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        ui: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
