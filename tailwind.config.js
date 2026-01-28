/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{vue,js,ts}",
    "./nuxt.config.ts"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        // Brand Blue replacement (User: #3E7CB1)
        indigo: {
          50: '#EBF3FB',
          100: '#D0E4F6',
          200: '#A8D0EF',
          300: '#75B5E6',
          400: '#4DA0DE',
          500: '#3E7CB1', // Main
          600: '#326493',
          700: '#284D73',
          800: '#203A56',
          900: '#18283C',
          950: '#0D1621',
        },
        // Neutral replacement (User Light: #F7F7FF, Dark: #222222)
        gray: {
          50: '#F7F7FF', // Main Light BG
          100: '#E6E8F0',
          200: '#D1D5DF',
          300: '#B0B7C6',
          400: '#8E98AC',
          500: '#6D7890',
          600: '#4F5A70',
          700: '#374052',
          800: '#262D3B',
          900: '#222222', // Main Dark Text/BG
          950: '#121212',
        },
        slate: {
          50: '#F7F7FF',
          100: '#E6E8F0',
          200: '#D1D5DF',
          300: '#B0B7C6',
          400: '#8E98AC',
          500: '#6D7890',
          600: '#4F5A70',
          700: '#374052',
          800: '#262D3B',
          900: '#222222',
          950: '#121212',
        },
        // Alias primary to the new brand blue for future use
        primary: {
          50: '#EBF3FB',
          100: '#D0E4F6',
          200: '#A8D0EF',
          300: '#75B5E6',
          400: '#4DA0DE',
          500: '#3E7CB1',
          600: '#326493',
          700: '#284D73',
          800: '#203A56',
          900: '#18283C',
          950: '#0D1621',
        },
        accent: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
