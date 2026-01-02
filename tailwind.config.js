/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        imperial: {
          yellow: '#D4AF37',
          red: '#2A0808',
        }
      },
      fontFamily: {
        serif: ['KaiTi', 'SimSun', 'serif'],
      }
    },
  },
  plugins: [],
}