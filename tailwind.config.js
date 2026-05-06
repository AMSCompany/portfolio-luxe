/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0C0C0E',
        'obsidian-light': '#131316',
        'obsidian-card': '#17171C',
        'obsidian-hover': '#1E1E24',
        gold: {
          DEFAULT: '#C8A86B',
          light: '#E2C98A',
          dim: '#8A7348',
          faint: 'rgba(200,168,107,0.08)',
        },
        emerald: {
          DEFAULT: '#2D6A4F',
          light: '#40916C',
          dark: '#1B4332',
          faint: 'rgba(45,106,79,0.15)',
        },
        cream: {
          DEFAULT: '#F2EBD9',
          dim: '#B8AFA0',
          muted: '#7A7068',
        },
      },
      fontFamily: {
        cinzel: ['var(--font-cinzel)', 'serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-dmsans)', 'sans-serif'],
      },
      backgroundImage: {
        'mughal-tile': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpolygon points='40%2C8 45%2C28 63%2C17 52%2C35 72%2C40 52%2C45 63%2C63 45%2C52 40%2C72 28%2C52 17%2C63 28%2C45 8%2C40 28%2C35 17%2C17 35%2C28' fill='none' stroke='%23C8A86B' stroke-width='0.6' opacity='0.14'/%3E%3C/svg%3E\")",
      },
      animation: {
        'spin-slow': 'spin 60s linear infinite',
        'spin-slower': 'spin 90s linear infinite',
        'spin-reverse': 'spin-reverse 80s linear infinite',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(-360deg)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
