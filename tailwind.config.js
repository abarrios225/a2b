/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0908',
        gold: '#c9a96e',
        wine: '#8b2635',
        cream: '#f5f0e8',
        'wine-light': '#e07a8a',
        'green-muted': '#6b7c5e',
        dark: '#1a1816',
        darker: '#141210',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
