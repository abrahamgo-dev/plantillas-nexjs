import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de marca: cámbiala por la identidad de tu tienda.
        ink: "#14171C",       // texto principal / fondo oscuro
        paper: "#F7F5F0",     // fondo claro
        brand: {
          DEFAULT: "#2B5F4C", // color principal (verde botella)
          light: "#3E8064",
          dark: "#1B3E31",
        },
        accent: "#E7B75F",    // color de acento (mostaza)
        line: "#E4E1D8",      // bordes / divisores
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        sm: "2px",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
