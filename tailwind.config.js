import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        secondary: '#8B5CF6',
        accent: '#EC4899',
        background: '#F9FAFB',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(79, 70, 229, 0.15)',
      },
    },
  },
  plugins: [forms],
}
