/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dbe8ff',
          500: '#3563e9',
          600: '#254edb',
          700: '#203fb3',
        },
        accent: {
          500: '#0f766e',
        },
      },
      boxShadow: {
        soft: '0 16px 40px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at top left, rgba(53, 99, 233, 0.18), transparent 32%), radial-gradient(circle at bottom right, rgba(15, 118, 110, 0.16), transparent 24%)',
      },
    },
  },
  plugins: [],
};
