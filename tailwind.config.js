/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep green — the "shade of the bazar tea garden"
        green: {
          50: '#EDF9F3',
          100: '#D6F3E4',
          200: '#A9E6C9',
          300: '#6FD3A6',
          400: '#35B57E',
          500: '#1B8F5F',
          600: '#14724C',
          700: '#0E5238',
          800: '#0A3B2A',
          900: '#06291E',
          950: '#041F17',
        },
        // Warm orange — the "clay roof of the bazar stall"
        orange: {
          50: '#FFF3E8',
          100: '#FFE6CE',
          200: '#FFD2A6',
          300: '#FFB877',
          400: '#FF9A4D',
          500: '#F97A1F',
          600: '#E4611A',
          700: '#C64F0A',
          800: '#A33E07',
          900: '#7A2E05',
        },
        // Off-white / warm paper
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EF',
          200: '#F2EBDD',
          300: '#E7DCC7',
        },
        // Deep green-grey ink for text
        ink: {
          DEFAULT: '#14211C',
          soft: '#55635C',
          mute: '#8A968F',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Hind Siliguri', 'system-ui', 'sans-serif'],
        bn: ['"Hind Siliguri"', 'Poppins', 'sans-serif'],
        display: ['Poppins', 'Hind Siliguri', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(6,41,30,0.04), 0 8px 24px -12px rgba(6,41,30,0.18)',
        lift: '0 18px 40px -18px rgba(6,41,30,0.35)',
        glow: '0 0 0 3px rgba(249,122,31,0.28)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'badge-bounce': {
          '0%,100%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.35)' },
          '60%': { transform: 'scale(0.9)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'badge-bounce': 'badge-bounce 0.5s ease',
        shimmer: 'shimmer 1.6s infinite',
        marquee: 'marquee 26s linear infinite',
        floaty: 'floaty 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
