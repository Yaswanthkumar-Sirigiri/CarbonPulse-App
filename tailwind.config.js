/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f8f5',
          100: '#e1efe7',
          200: '#c5dfd2',
          300: '#9bc8b4',
          400: '#6da991',
          500: '#4c8d74',
          600: '#3a715c',
          700: '#2f5b4b',
          800: '#274a3e',
          900: '#213e34',
          950: '#11231e',
        },
        earth: {
          50: '#faf8f5',
          100: '#f4efe6',
          200: '#e8dcce',
          300: '#d7c2aa',
          400: '#c3a283',
          500: '#b08660',
          600: '#a2734f',
          700: '#875d40',
          800: '#6d4c36',
          900: '#593f2f',
          950: '#302018',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
