/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: '#F2F8F7', dark: '#081D23' },
        surface: { DEFAULT: '#FFFFFF', dark: '#102A31' },
        ink: { DEFAULT: '#163D48', dark: '#F0F6F3' },
        copy: { DEFAULT: '#55757E', dark: '#A8BEC0' },
        muted: { DEFAULT: '#64838C', dark: '#90A9AD' },
        sea: { DEFAULT: '#237C80', dark: '#93DDCF' },
        edge: { DEFAULT: '#CCDDE0', dark: '#284653' },
        outline: { DEFAULT: '#8EA7AD', dark: '#698288' },
        waterline: {
          DEFAULT: 'rgba(70, 140, 144, 0.08)',
          dark: 'rgba(147, 221, 207, 0.07)',
        },
        kakao: '#FEE500',
        provider: '#191919',
      },
    },
  },
  plugins: [],
};
