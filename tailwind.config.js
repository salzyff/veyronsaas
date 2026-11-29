/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#101820",
        champagne: "#D5B98C",
        ivory: "#F5F2EB",
        mist: "#77838B",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: [
          "clamp(2.75rem, 6.5vw + 1rem, 5.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.035em" },
        ],
        h1: [
          "clamp(2.25rem, 4.5vw + 0.75rem, 3.75rem)",
          { lineHeight: "1.05", letterSpacing: "-0.025em" },
        ],
        h2: [
          "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)",
          { lineHeight: "1.12", letterSpacing: "-0.02em" },
        ],
        h3: ["1.25rem", { lineHeight: "1.3", letterSpacing: "-0.015em" }],
        body: ["1rem", { lineHeight: "1.75" }],
        small: ["0.875rem", { lineHeight: "1.65" }],
      },
      spacing: {
        section: "clamp(5rem, 10vw, 9rem)",
      },
      maxWidth: {
        "8xl": "84rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};