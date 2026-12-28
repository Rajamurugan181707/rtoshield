/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#060913',
        cream: '#f1f5f9',
        vermilion: '#22d3ee',
        violetai: '#a855f7',
        hairline: '#1e2e4a',
        surface: '#0c1324',
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        serif: ['"Orbitron"', 'sans-serif'],
        sans: ['"Exo 2"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
