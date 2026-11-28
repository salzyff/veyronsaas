/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#101820",
        champagne: "#D5B98C",
        ivory: "#F5F2EB",
        slate: "#77838B",
        // Alpha-friendly border utilities
        border: {
          DEFAULT: "rgba(119, 131, 139, 0.16)",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(2.5rem, 5vw + 1rem, 4.5rem)", { lineHeight: 1.05, letterSpacing: "-0.02em" }],
        "h1": ["clamp(2rem, 4vw + 0.5rem, 3rem)", { lineHeight: 1.15, letterSpacing: "-0.01em" }],
        "h2": ["clamp(1.75rem, 3vw + 0.5rem, 2.25rem)", { lineHeight: 1.2, letterSpacing: "-0.01em" }],
        "h3": ["1.375rem", { lineHeight: 1.3, letterSpacing: "-0.01em" }],
        "body": ["1rem", { lineHeight: 1.6 }],
        "small": ["0.875rem", { lineHeight: 1.5 }],
      },
      spacing: {
        "section": "clamp(3rem, 8vw, 6rem)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.7s ease-out forwards",
        "blur-in": "blurIn 0.8s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blurIn: {
          "0%": { opacity: "0", filter: "blur(12px)" },
          "100%": { opacity: "1", filter: "blur(0)" },
        },
      },
    },
  },
  plugins: [],
}
