import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFEFA",
        sage: { DEFAULT: "#788979", soft: "#DCE3D8", dark: "#445545" },
        line: "#B59A63",
        ink: "#334036",
      },
      fontFamily: {
        script: ["var(--font-script)"],
        serif: ["var(--font-serif)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};

export default config;
