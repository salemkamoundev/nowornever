/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        night: {
          900: '#050511', // Deep Midnight (Fond principal)
          800: '#0f172a', // Midnight Blue (Fond secondaire)
        },
        neon: {
          purple: '#D946EF', // Neon Purple
          pink: '#F43F5E',   // Hot Pink
          blue: '#3B82F6',   // Electric Blue
        },
        glass: {
          surface: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)',
        }
      },
      boxShadow: {
        'neon': '0 0 10px rgba(217, 70, 239, 0.5), 0 0 20px rgba(217, 70, 239, 0.3)',
      }
    },
  },
  plugins: [],
}
