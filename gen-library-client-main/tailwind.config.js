import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader Variable"', 'Georgia', 'serif'],
      },
      colors: { gold: '#e6bd6c' },
    },
  },
  plugins: [daisyui],
  daisyui: {
    logs: false,
    themes: [
      {
        genlibrary: {
          'color-scheme': 'dark',
          primary: '#4fd1c0',
          'primary-content': '#04201d',
          secondary: '#e6bd6c',
          'secondary-content': '#2a1c02',
          accent: '#4fd1c0',
          neutral: '#14263b',
          'neutral-content': '#e9edf0',
          'base-100': '#0a1626',
          'base-200': '#0f1f33',
          'base-300': '#1a304a',
          'base-content': '#e9edf0',
          info: '#7cc4f5',
          success: '#62d6a0',
          warning: '#f0c36a',
          error: '#ff8f85',
          '--rounded-btn': '0.5rem',
          '--rounded-box': '0.75rem',
        },
      },
    ],
  },
}
