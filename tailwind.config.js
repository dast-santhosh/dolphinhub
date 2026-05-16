/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#185FA5',
          light: '#E6F1FB',
          dark: '#0C447C',
          accent: '#4A9EFF'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'brand': '0 20px 50px rgba(24, 95, 165, 0.2)',
        'brand-hover': '0 25px 60px rgba(24, 95, 165, 0.3)'
      }
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
