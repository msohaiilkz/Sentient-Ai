/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inria-sans':['Inria Sans', 'sans-serif'],
        'inria-serif':['Inria Serif','sans-serif'],
        'inter':['Inter', 'sans-serif'],

      },
    },
  },
  plugins: [],
}

