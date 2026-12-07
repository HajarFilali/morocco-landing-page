/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: '#F8F7F4',
        platinum: '#E6E5E3',
        charcoal: '#202126',
        champagne: '#EAE4DE',
        silver: {
          light: '#E5E7EB',
          DEFAULT: '#BFC2C5',
          dark: '#94989E'
        },
        olive: {
          light: '#919580',
          DEFAULT: '#777A67',
          dark: '#585B49'
        },
        mauve: {
          light: '#C9A7B0',
          DEFAULT: '#B78F9A',
          dark: '#9E7480'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(32, 33, 38, 0.07)',
        'luxury-lg': '0 30px 60px -20px rgba(32, 33, 38, 0.12)',
        'silver-glow': '0 0 25px rgba(191, 194, 197, 0.45)',
      }
    },
  },
  plugins: [],
}

