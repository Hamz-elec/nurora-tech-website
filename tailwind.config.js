/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "ink" reste le nom du token de fond (historique), mais porte
        // désormais des valeurs claires : du blanc cassé au gris très pâle.
        ink: {
          DEFAULT: '#FBFBFC',
          900: '#FBFBFC',
          800: '#F3F3F6',
          700: '#ECECF1',
          600: '#E2E2E9',
          500: '#CFCFDA',
        },
        // "paper" reste le nom du token de texte principal, désormais foncé.
        paper: '#15151B',
        mist: '#6B6B78',
        accent: {
          DEFAULT: '#6C63FF',
          light: '#5A50E8',
          dim: '#4A43C4',
        },
        line: 'rgba(21,21,27,0.08)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.4rem, 5.5vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h2': ['clamp(1.9rem, 3.4vw, 2.8rem)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        'h3': ['clamp(1.15rem, 1.6vw, 1.35rem)', { lineHeight: '1.3' }],
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at 50% 0%, rgba(108,99,255,0.18), transparent 60%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'glow': '0 0 0 1px rgba(21,21,27,0.04), 0 20px 60px -20px rgba(108,99,255,0.35)',
        'card': '0 1px 0 rgba(255,255,255,0.6) inset, 0 20px 40px -28px rgba(21,21,27,0.18)',
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
