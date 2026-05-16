/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6B46C1'
      },
      fontFamily: {
        roboto: ['Roboto Condensed', 'sans-serif'],
        arial: ['Arial', 'sans-serif']
      },
    }
  },
  plugins: []
};
