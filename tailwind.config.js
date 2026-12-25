/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Deep green — header, footer, headings (#0F5132 lives at green-700) */
        green: {
          50: '#EAF5EF',
          100: '#CDE7D8',
          200: '#A2CFB6',
          300: '#6FB28E',
          400: '#3D9165',
          500: '#1E7349',
          600: '#14603C',
          700: '#0F5132',
          800: '#0C4229',
          900: '#093220',
          950: '#062118',
        },
        /* Yellow — main buttons and highlights (#FFC107 lives at yellow-400) */
        yellow: {
          50: '#FFF9E6',
          100: '#FFF1C2',
          200: '#FFE794',
          300: '#FFD95C',
          400: '#FFC107',
          500: '#E8AE00',
          600: '#C08F00',
          700: '#96700A',
          800: '#6F5308',
          900: '#4E3A05',
        },
        /* Coral — sale and discount badges (#E5533D lives at coral-400) */
        coral: {
          50: '#FDEDEA',
          100: '#FAD2CB',
          200: '#F4A99A',
          300: '#EE7F6A',
          400: '#E5533D',
          500: '#D2402A',
          600: '#B33420',
          700: '#8E2819',
          800: '#6B1E12',
          900: '#49140C',
        },
        /* Cream — page background (#FFF9EC lives at cream-100) */
        cream: {
          50: '#FFFDF6',
          100: '#FFF9EC',
          200: '#FAF0DB',
          300: '#EDE0C6',
        },
        /* Charcoal — body text (#1F2933 is `ink`) */
        ink: {
          DEFAULT: '#1F2933',
          soft: '#52606D',
          mute: '#7B8794',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        bn: ['"Hind Siliguri"', '"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.5' }], // 13px
        sm: ['0.9375rem', { lineHeight: '1.65' }], // 15px
        base: ['1.0625rem', { lineHeight: '1.7' }], // 17px
        lg: ['1.1875rem', { lineHeight: '1.6' }], // 19px
        xl: ['1.375rem', { lineHeight: '1.45' }], // 22px
        '2xl': ['1.75rem', { lineHeight: '1.3' }], // 28px
        '3xl': ['2.25rem', { lineHeight: '1.22' }], // 36px — section titles
        '4xl': ['2.5rem', { lineHeight: '1.18' }], // 40px — section titles
        '5xl': ['3rem', { lineHeight: '1.12' }], // 48px
        '6xl': ['3.5rem', { lineHeight: '1.06' }], // 56px — hero
        '7xl': ['4rem', { lineHeight: '1.04' }], // 64px — hero desktop
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,81,50,0.05), 0 10px 26px -14px rgba(15,81,50,0.2)',
        lift: '0 20px 44px -20px rgba(15,81,50,0.38)',
        glow: '0 0 0 3px rgba(255,193,7,0.45)',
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
