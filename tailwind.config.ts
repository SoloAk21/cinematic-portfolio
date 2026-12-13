import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2.5rem", xl: "4rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1440px" },
    },
    extend: {
      colors: {
        ink: { DEFAULT: "#0A0A0A", 900: "#060606", 800: "#111111", 700: "#181818" },
        paper: { DEFAULT: "#EEEBE4", dim: "#A7A49C", mute: "#8C8981" },
        signal: { DEFAULT: "#FCCB00", soft: "#FFE066", deep: "#C99F00" },
        line: "rgba(238, 235, 228, 0.1)",
      },
      fontFamily: {
        sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', '"Serif Fallback"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', '"Mono Fallback"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(4.5rem, 22vw, 15rem)", { lineHeight: "0.82", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(3rem, 9vw, 8.5rem)", { lineHeight: "0.88", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(2.25rem, 5.5vw, 5rem)", { lineHeight: "0.95", letterSpacing: "-0.015em" }],
        micro: ["0.75rem", { lineHeight: "1.1rem", letterSpacing: "0.12em" }],
      },
      transitionTimingFunction: {
        cut: "cubic-bezier(0.7, 0, 0.2, 1)",
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
