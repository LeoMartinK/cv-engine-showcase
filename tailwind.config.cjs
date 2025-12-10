/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  safelist: [],
  theme: {
    extend: {
      colors: {
        // Fondos principales
        "bg-primary": "#040414",
        "bg-secondary": "#04043c",
        "bg-card": "#040434",
        "bg-card-alt": "#04042c",

        // --- CONFIGURACIÓN HÍBRIDA (Para que funcionen ambos) ---

        // 1. Para la clase: "text-muted" (Tono secundario/grisáceo) o #d6d5e3
        muted: "#cbd5e1",

        // 2. Para la clase: "text-text-muted" (Tu tono lila original - NO LO TOCAMOS)
        "text-muted": "#e4e4e7",

        // Otros textos
        "text-dialog": "#b898e8",
        dark: "#000000",

        // Violetas
        violet: {
          300: "#3704c9",
          400: "#8404dc",
          500: "#5706f3",
          600: "#4707a0",
          700: "#14043c",
          800: "#0e048c",
        },
        // Azules
        blue: {
          400: "#24c1fb",
          500: "#105af8",
          600: "#044ca0",
          700: "#04246b",
        },
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #5706f3 0%, #24c1fb 100%)",
        "grad-royal": "linear-gradient(135deg, #4707a0 0%, #8404dc 100%)",
        "grad-deep": "linear-gradient(135deg, #044ca0 0%, #04246b 100%)",
      },
      backdropBlur: {
        glass: "10px",
      },
      boxShadow: {
        "glow-1": "0 0 20px rgba(87, 6, 243, 0.3)",
        "glow-2": "0 0 30px rgba(36, 193, 251, 0.2)",
      },
    },
  },
  plugins: [],
};
