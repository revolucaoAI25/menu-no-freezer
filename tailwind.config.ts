import type { Config } from 'tailwindcss';

// Paleta da identidade visual Menu no Freezer.
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        petroleo: { DEFAULT: '#1F3342', escuro: '#152430', claro: '#3A5468' },
        teal: { DEFAULT: '#008A76', escuro: '#006F5F', claro: '#2AA48F', bg: '#E4F3EE' },
        suave: { DEFAULT: '#B9D9A7', claro: '#DDEDD2', bg: '#F0F7EA' },
        laranja: { DEFAULT: '#F08A3C', escuro: '#D9712A', claro: '#F9C49B', bg: '#FDEEDF' },
        creme: { DEFAULT: '#F7E8D3', claro: '#FBF7F0', escuro: '#EFDDC3' },
        alerta: { DEFAULT: '#D64F45', claro: '#FCE8E6' },
      },
      fontFamily: {
        sans: ['var(--font-nunito)', 'system-ui', 'sans-serif'],
        display: ['var(--font-nunito)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        cartao: '0 2px 12px -3px rgba(31,51,66,.12), 0 1px 2px rgba(31,51,66,.06)',
        suave: '0 14px 34px -16px rgba(31,51,66,.35)',
        livro: '0 22px 40px -18px rgba(21,36,48,.55), 0 4px 10px rgba(21,36,48,.12)',
        cta: '0 10px 24px -8px rgba(0,138,118,.7)',
        laranja: '0 10px 24px -8px rgba(217,113,42,.7)',
      },
      keyframes: {
        entra: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        brilho: { '0%': { transform: 'translateX(-120%)' }, '60%,100%': { transform: 'translateX(220%)' } },
        pulso: { '0%,70%,100%': { transform: 'scale(1)' }, '80%': { transform: 'scale(1.035)' }, '90%': { transform: 'scale(.99)' } },
        flutua: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-7px)' } },
        pop: { '0%': { transform: 'scale(.4)', opacity: '0' }, '60%': { transform: 'scale(1.15)', opacity: '1' }, '100%': { transform: 'scale(1)' } },
        neve: { '0%': { transform: 'translateY(-10%) rotate(0)' }, '100%': { transform: 'translateY(110%) rotate(180deg)' } },
      },
      animation: {
        entra: 'entra .5s cubic-bezier(.2,.7,.2,1) both',
        pulso: 'pulso 3s ease-in-out infinite',
        flutua: 'flutua 5s ease-in-out infinite',
        pop: 'pop .34s cubic-bezier(.2,.9,.3,1.2) both',
      },
    },
  },
  plugins: [],
} satisfies Config;
