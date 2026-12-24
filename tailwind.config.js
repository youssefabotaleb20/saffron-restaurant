/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Every colour comes from the plant: the spice, the petals, the threads.
      colors: {
        saffron: '#F7B21B',
        violet: '#3B1A63',
        night: '#1E0C36',
        petal: '#8E6CCB',
        lilac: '#BBA3E8',
        mist: '#F1EBFA',
        thread: '#C92614',
      },
      fontFamily: {
        display: ['Rakkas', '"Rakkas Fallback"', 'Georgia', 'serif'],
        sans: ['"Alexandria Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
