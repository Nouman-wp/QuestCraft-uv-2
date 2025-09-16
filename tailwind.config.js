/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'pricedown': ['pricedown', 'monospace'],
        'gaming': ['Orbitron', 'monospace'],
        'orbitron': ['Orbitron', 'monospace'],
      },
      colors: {
        avalanche: {
          red: '#E84142',
          darkRed: '#B91C1C',
          black: '#000000',
          gray: '#1F2937',
          white: '#FFFFFF',
        },
        minecraft: {
          primary: '#E84142',
          dark: '#7f1d1d',
          accent: '#dc2626',
        },
        gta: {
          primary: '#E84142',
          dark: '#1C1C1C',
          accent: '#dc2626',
          red: '#E84142',
        },
        roblox: {
          primary: '#E84142',
          red: '#E84142',
          dark: '#7f1d1d',
          accent: '#dc2626',
        },
        future: {
          primary: '#E84142',
          red: '#E84142',
          dark: '#7f1d1d',
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slide-up 0.8s ease-out',
        'slide-left': 'slide-left 0.8s ease-out',
        'slide-right': 'slide-right 0.8s ease-out',
        'zoom-in': 'zoom-in 0.8s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'gradient-x': 'gradient-x 3s ease infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(220, 38, 38, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(220, 38, 38, 0.8)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-left': {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-right': {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'zoom-in': {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        'pulse-glow': {
          '0%, 100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '0.8',
            transform: 'scale(1.05)',
          },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

