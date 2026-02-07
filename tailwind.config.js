/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0ff',
          100: '#cce0ff',
          200: '#99c2ff',
          300: '#66a3ff',
          400: '#3385ff',
          500: '#001f5c',
          600: '#001947',
          700: '#001333',
          800: '#000d1f',
          900: '#00070f'
        },
        secondary: {
          50: '#ffffff',
          100: '#f8f9fa',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#ffffff',
          600: '#f0f0f0',
          700: '#e0e0e0',
          800: '#d0d0d0',
          900: '#c0c0c0'
        },
        accent: {
          500: '#001f5c',
          600: '#001947'
        }
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
