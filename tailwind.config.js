/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      spacing: {
        4.5: '1.125rem',
        5.5: '1.375rem',
        9.5: '2.375rem',
      },
      colors: {
        brand: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
          950: '#2E1065',
        },
        surface: {
          canvas: '#FAF9FF',
          card: '#FFFFFF',
          muted: '#F4F1FC',
          border: '#E9E4F5',
          subtle: '#F1EEFA',
        },
        ink: {
          primary: '#140E29',
          secondary: '#4B4463',
          muted: '#7A7391',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20, 14, 41, 0.04), 0 6px 20px -10px rgba(124, 58, 237, 0.12)',
        card: '0 1px 3px rgba(20, 14, 41, 0.03), 0 8px 24px -12px rgba(124, 58, 237, 0.08)',
        elevated: '0 12px 36px -12px rgba(124, 58, 237, 0.2), 0 2px 6px rgba(20, 14, 41, 0.04)',
        glow: '0 0 0 4px rgba(124, 58, 237, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7C3AED 0%, #9333EA 50%, #6D28D9 100%)',
        'soft-mesh':
          'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(124, 58, 237, 0.14), transparent 70%), radial-gradient(ellipse 50% 45% at 90% 10%, rgba(167, 139, 250, 0.12), transparent 65%)',
      },
    },
  },
  plugins: [],
};
