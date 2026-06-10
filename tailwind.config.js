/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base':    '#050506',
        'bg-card':    '#0A0A0C',
        'bg-surface': '#121216',
        'bg-border':  '#232329',
        'red':        '#E8112D',
        'blue':       '#1B49E0',
        'gold':       '#FFC233',
        'green':      '#19C37D',
        'white-warm': '#FAFAF7',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        head:    ['Archivo', 'sans-serif'],
        body:    ['Archivo', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        data:    ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
