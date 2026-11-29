/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        page: "#0B0C11",
        surface: "#12141B",
        ink: "#F3F1EB",
        lime: "#D3EF79",
        violet: "#9C92FF",
        muted: "#A1A3AF",
      },
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["DM Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["Instrument Serif", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.065em",
      },
    },
  },
  plugins: [],
};
