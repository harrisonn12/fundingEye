/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080a0f',
        surface: '#0d1117',
        panel: '#111620',
        border: 'rgba(255,255,255,0.07)',
        cyan: {
          400: '#00d4ff',
          500: '#00b8e0',
        },
        accent: '#7c3aed',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
