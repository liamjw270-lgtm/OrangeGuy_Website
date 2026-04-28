/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#F07D2B',
        'brand-dark': '#2A2A2A',
        'brand-deep': '#1A1A1A',
        'brand-gray-mid': '#555555',
        'brand-gray-light': '#888888',
        'brand-cream': '#F0ECE3',
        'brand-card': '#F7F4EF',
        'brand-rule': '#E8E2D8',
        'brand-near-black': '#1A1A1A',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"DejaVu Sans Condensed"', 'Impact', 'sans-serif'],
        body: ['Inter', '"DejaVu Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        'bounce-subtle': 'bounceSubtle 2s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'pulse-orange': 'pulseOrange 2.5s ease-in-out infinite',
        shake: 'shake 0.5s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseOrange: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(240,125,43,0.3)' },
          '50%': { boxShadow: '0 0 45px rgba(240,125,43,0.65)' },
        },
        shake: {
          '0%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(-12deg)' },
          '40%': { transform: 'rotate(12deg)' },
          '60%': { transform: 'rotate(-10deg)' },
          '80%': { transform: 'rotate(10deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
    },
  },
  plugins: [],
}
