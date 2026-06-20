/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pibox: {
          orange: '#FF6B35',
          'orange-dark': '#E55A25',
          'orange-light': '#FF8C5A',
          purple: '#7334CC',
          'purple-dark': '#5C27A8',
          'purple-light': '#8F4FE0',
          yellow: '#FFD600',
          dark: '#1A0A3B',
        },
      },
    },
  },
  plugins: [],
}

