/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        primary: "#060A08",
        secondary: "#8FA89B",
        tertiary: "#0C1511",
        "black-100": "#0A110E",
        "black-200": "#050807",
        "white-100": "#ECFDF5",
        mint: "#34D399",
        cyanHud: "#22D3EE",
        amberSyntax: "#FBBF24",
        violetSyntax: "#C084FC",
      },
      boxShadow: {
        card: "0px 24px 70px -20px rgba(16, 185, 129, 0.22)",
        hud: "0 0 0 1px rgba(52, 211, 153, 0.16), 0 20px 50px -20px rgba(0, 0, 0, 0.85)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};
