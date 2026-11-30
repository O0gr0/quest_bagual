/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#0B0F19',
          muted: '#111827',
        },
        surface: {
          DEFAULT: '#161E2E',
          subtle: '#1E293B',
        },
        brand: {
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
        accent: {
          500: '#10B981',
          600: '#059669',
        },
        ink: {
          primary: '#F8FAFC',
          body: '#CBD5E1',
          muted: '#94A3B8',
        },
      },
    },
  },
  plugins: [],
};
