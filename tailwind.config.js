/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#FAF0E6',
        'alice-blue': '#F0F8FF',
        lavender: '#E6E6FA',
        'misty-rose': '#FFE4E1',
        thistle: '#D8BFD8',
        'soft-black': '#2D2D2D',
        'deep-plum': '#3B2A4A',
      },
      boxShadow: {
        cta: '0px 2px 8px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        badge: '20px',
      },
    },
  },
  plugins: [],
}
