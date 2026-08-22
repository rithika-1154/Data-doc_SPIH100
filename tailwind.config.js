/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F5',
        slate: {
          dark: '#1E293B',
        },
        terracotta: '#E07A5F',
        sage: '#81B29A',
        mustard: '#F2CC8F',
        sky: '#A8DADC',
      },
      fontFamily: {
        display: ['Nunito', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'tactile': '4px 4px 0px 0px rgba(30,41,59,1)',
        'tactile-sm': '2px 2px 0px 0px rgba(30,41,59,1)',
        'tactile-lg': '6px 6px 0px 0px rgba(30,41,59,1)',
        'tactile-pressed': '1px 1px 0px 0px rgba(30,41,59,1)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
