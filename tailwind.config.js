/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base':    '#080B12',
        'bg-card':    '#0D1117',
        'bg-surface': '#131B2E',
        'bg-border':  '#1C2A3A',
        'cyan':       '#00E5FF',
        'amber':      '#FFB347',
        'pass':       '#00FF88',
        'fail':       '#FF4560',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        data:    ['"Roboto Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
