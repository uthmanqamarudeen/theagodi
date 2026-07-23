/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-emerald': '#0B2D1F',
        'forest-green': '#1A4A30',
        'champagne-gold': '#C9A96E',
        'warm-ivory': '#FAF7F2',
        'near-black': '#080F0B',
        'text-dark': '#1A1A1A',
        'text-muted': '#6B6B6B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
