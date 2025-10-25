/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pastelPink: '#F8BBD0',
        pastelPurple: '#E1BEE7',
        pastelBlue: '#BBDEFB',
        brand: {
          primary: '#F8BBD0',
          secondary: '#E1BEE7',
          accent: '#BBDEFB',
          dark: '#4A4A4A',
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
