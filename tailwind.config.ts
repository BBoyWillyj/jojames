import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Builderon theme palette
        brand: {
          dark: "#0F172A",      // Deep slate / navy blue background
          accent: "#FF5E14",    // Bright safety orange for CTAs/highlights
          gray: "#F8FAFC",      // Light grey for sections
          textDark: "#1E293B",  // Deep charcoal for text
          textMuted: "#64748B", // Subdued slate-gray for paragraphs
        },
      },
      fontFamily: {
        // Thick sans-serif perfect for construction headings
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;