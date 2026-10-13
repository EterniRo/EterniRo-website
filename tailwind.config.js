/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',     // Slate 900
          // Text and buttons on white: the logo blue darkened to pass WCAG AA (4.9:1)
          primary: '#0878B0',
          hover: '#065F8C',
          // The logo blue — icons, large type, and text on dark backgrounds
          accent: '#0A8CCB',
          light: '#f8fafc',    // Slate 50
          50: '#E8F5FC',
          100: '#CCE9F7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
