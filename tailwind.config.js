/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core palette — Nilgiris forest at dusk, muted gold like turmeric/spice
        ink: '#0E1F17',        // near-black forest green — primary background
        forest: '#16321F',    // deep moss green — secondary surfaces
        moss: '#22452D',      // panel / card base green
        sage: '#8BAE96',      // muted sage — secondary text, borders
        mist: '#F4F2EA',      // warm off-white — light section bg
        gold: '#C9A455',      // muted turmeric gold — accent
        goldDim: '#8C723C',   // darker gold for hover/borders
        clay: '#B4744A',      // secondary warm accent, used sparingly
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      backgroundImage: {
        'contour': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'%3E%3Cg fill='none' stroke='%238BAE96' stroke-opacity='0.08' stroke-width='1'%3E%3Cpath d='M0 400 Q 200 300 400 400 T 800 400'/%3E%3Cpath d='M0 440 Q 200 340 400 440 T 800 440'/%3E%3Cpath d='M0 480 Q 200 380 400 480 T 800 480'/%3E%3Cpath d='M0 520 Q 200 420 400 520 T 800 520'/%3E%3Cpath d='M0 360 Q 200 260 400 360 T 800 360'/%3E%3Cpath d='M0 320 Q 200 220 400 320 T 800 320'/%3E%3C/g%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(14, 31, 23, 0.37)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
