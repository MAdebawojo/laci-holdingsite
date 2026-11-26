/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          deep: '#173B43',
          healthcare: '#286B70',
          darker: '#0F272D',
          hover: '#1F5357',
        },
        gold: {
          warm: '#D5A85B',
          light: '#EAD4A8',
          subtle: 'rgba(213, 168, 91, 0.15)',
          hairline: 'rgba(213, 168, 91, 0.35)',
          text: '#8A651E', // WCAG 2.2 AA compliant >= 4.5:1 on light backgrounds
          'text-large': '#9B7222', // >= 3:1 on light backgrounds for 24px+ bold
        },
        ivory: {
          warm: '#F4F1E9',
          light: '#FAF8F4',
          subtle: '#E8E3D7',
        },
        charcoal: {
          DEFAULT: '#333B3D',
          muted: '#5B6568',
          light: '#727E82',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(23, 59, 67, 0.06)',
        'lift': '0 12px 28px -4px rgba(23, 59, 67, 0.10)',
        'elevated': '0 20px 35px -6px rgba(23, 59, 67, 0.15)',
      },
    },
  },
  plugins: [],
}
