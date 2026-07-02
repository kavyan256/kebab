/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core palette
        char: {
          DEFAULT: '#1a1410',
          50: '#2a231d',
          100: '#241e18',
          200: '#1e1812',
          300: '#18120c',
          400: '#120c06',
          500: '#0c0600',
        },
        // Dishum - earthy, terracotta
        dishum: {
          DEFAULT: '#c4785a',
          light: '#d8967a',
          dark: '#a65c40',
          terracotta: '#b85c38',
          clay: '#d4a574',
          brass: '#c9a962',
          earth: '#8b6f47',
        },
        // Kebabecue - dark, fiery
        kebabecue: {
          DEFAULT: '#e2652b',
          light: '#ff8a50',
          dark: '#b8451a',
          ember: '#ff6b35',
          flame: '#ff4500',
          smoke: '#3d3d3d',
          steel: '#71797E',
        },
        // Shared accent colors
        turmeric: {
          DEFAULT: '#d9a441',
          light: '#e8be6a',
          dark: '#b8892e',
        },
        cream: {
          DEFAULT: '#f3e6d3',
          dim: '#cbb99f',
          light: '#faf5ed',
        },
        teal: {
          DEFAULT: '#235c53',
          light: '#3a7a6f',
          dark: '#1a4a42',
        },
        chili: {
          DEFAULT: '#a63a2a',
          light: '#c75a4a',
          dark: '#8a2a1a',
        }
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        manrope: ['Manrope', 'sans-serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(4rem, 12vw, 12rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(3rem, 8vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2rem, 5vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 3rem)', { lineHeight: '1.1', letterSpacing: '0' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '50': '12.5rem',
        '58': '14.5rem',
        '66': '16.5rem',
        '74': '18.5rem',
        '82': '20.5rem',
        '90': '22.5rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'smoke': 'smoke 8s ease-in-out infinite',
        'ember': 'ember 3s ease-in-out infinite',
        'flicker': 'flicker 0.5s ease-in-out infinite alternate',
        'charcoal': 'charcoal 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(226, 101, 43, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(226, 101, 43, 0.6)' },
        },
        smoke: {
          '0%, 100%': { opacity: '0.3', transform: 'translateY(0) scale(1)' },
          '50%': { opacity: '0.6', transform: 'translateY(-30px) scale(1.1)' },
        },
        ember: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        flicker: {
          '0%': { opacity: '0.8' },
          '100%': { opacity: '1' },
        },
        charcoal: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.2)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 120% 90% at 75% 30%, rgba(226,101,43,0.15), transparent 60%), radial-gradient(ellipse 90% 70% at 10% 90%, rgba(35,92,83,0.2), transparent 60%)',
        'char-gradient': 'linear-gradient(180deg, #241e18 0%, #1a1410 100%)',
        'dishum-gradient': 'linear-gradient(135deg, #8b6f47 0%, #c4785a 50%, #d4a574 100%)',
        'kebabecue-gradient': 'linear-gradient(135deg, #1a1410 0%, #2a231d 50%, #e2652b 100%)',
        'wood-texture': 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.08\'/%3E%3C/svg%3E")',
      },
      boxShadow: {
        'ember': '0 0 60px rgba(226, 101, 43, 0.4)',
        'ember-sm': '0 0 30px rgba(226, 101, 43, 0.3)',
        'char': '0 20px 40px -20px rgba(0, 0, 0, 0.8)',
        'card': '0 18px 34px -18px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'premium': '0 30px 60px -20px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(217, 164, 65, 0.15)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      }
    },
  },
  plugins: [],
}
