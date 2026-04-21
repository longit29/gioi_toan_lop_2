/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      colors: {
        coral: '#FF6B6B',
        mint: '#4ECDC4',
        sunny: '#FFE66D',
        sky: '#74B9FF',
        grape: '#A29BFE',
        peach: '#FD79A8',
      },
    },
  },
  plugins: [],
}
