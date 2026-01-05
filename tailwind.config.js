/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-color': '#BC232B',
        'secondary-color': '#1B1B1F',
        'accent-color': '#FFA500',
        'dark-section': '#F5F5F7',
      },
    },
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1180px',
      'xl': '1300px',
      '2xl': '1536px',
    }
  },
  plugins: [],
}

