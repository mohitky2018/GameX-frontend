/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          orange: '#FF6B35',
          'orange-light': '#FF8C42',
          'orange-dark': '#E55A2B',
        },
        background: {
          primary: '#0F0F23',
          secondary: '#1A1A2E',
          'light-primary': '#F8F9FA',
          'light-secondary': '#FFFFFF',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
          'light-primary': '#1A1A2E',
          'light-secondary': '#6B7280',
        }
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)',
        'orange-gradient-hover': 'linear-gradient(135deg, #E55A2B 0%, #FF6B35 100%)',
      },
      boxShadow: {
        'orange-glow': '0 0 20px rgba(255, 107, 53, 0.3)',
        'orange-glow-lg': '0 0 40px rgba(255, 107, 53, 0.4)',
      },
      animation: {
        'pulse-orange': 'pulse-orange 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-orange': {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '.7',
          },
        }
      }
    },
  },
  plugins: [],
}