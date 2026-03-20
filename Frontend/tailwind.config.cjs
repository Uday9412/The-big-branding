/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5edff',
          100: '#ead7ff',
          200: '#d3b0ff',
          300: '#b97eff',
          400: '#9b52ff',
          500: '#7f2aff',
          600: '#6a19e6',
          700: '#5714b8',
          800: '#45108f',
          900: '#340c6f',
        },
      },
    },
  },
  plugins: [],
}

