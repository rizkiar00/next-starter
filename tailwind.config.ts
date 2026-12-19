import type { Config } from 'tailwindcss'

// Palette: ledger paper and blue-grey ink, Go blue as the accent, and one
// colour per HTTP outcome (posted 2xx, hold 4xx, reject 5xx and errors).
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutral scale: cool paper at the light end, ink (#1C2430) at the dark end.
        slate: {
          50: '#F5F6F3',
          100: '#ECEEE9',
          200: '#D9DED6',
          300: '#C3C9C1',
          400: '#8C948F',
          500: '#646C6B',
          600: '#4A535A',
          700: '#343D47',
          800: '#26303B',
          900: '#1C2430',
          950: '#121820',
        },
        go: {
          50: '#E8F5F8',
          100: '#CDEAF1',
          200: '#9FD5E3',
          300: '#5FB8CF',
          400: '#2A9DBA',
          500: '#0090B0',
          600: '#007D9C',
          700: '#00657F',
          800: '#0B5163',
          900: '#0E4352',
        },
        posted: {
          50: '#EDF6F0',
          200: '#B9DCC5',
          600: '#2F7D4F',
          700: '#266841',
          800: '#1F5535',
          900: '#18432A',
        },
        hold: { 50: '#FBF4E6', 200: '#EBD3A2', 600: '#B7791F', 700: '#94621A', 800: '#734C15' },
        reject: {
          50: '#FCEFEE',
          200: '#F2C5C1',
          400: '#D9584D',
          500: '#C93A2E',
          600: '#B42318',
          700: '#931C14',
          800: '#741610',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        // Controls 6px, panels 10px.
        md: '6px',
        lg: '10px',
      },
      keyframes: {
        'log-in': {
          from: { opacity: '0', transform: 'translateY(-4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'log-in': 'log-in 180ms ease-out' },
    },
  },
  plugins: [],
}

export default config
