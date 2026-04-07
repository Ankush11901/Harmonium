export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        'brand-gold': '#C9A227',
        'brand-gold-light': '#e0c068',
        'brand-gold-dark': '#a3811d',
        'brand-cream': '#FAF3E0',
        'brand-dark': '#0a0a0a',
        'brand-dark-light': '#141414',
        'brand-dark-lighter': '#1a1a1a',
      },
    },
  },
  plugins: [],
}
