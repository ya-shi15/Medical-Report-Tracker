/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: '#1a6fbf',
          light: '#e8f2fb',
          mid: '#3d8fd4',
          dark: '#0d4a85',
        },
        bg: '#f4f8fd',
        surface: '#ffffff',
        text: {
          DEFAULT: '#1a202c',
          secondary: '#5a6a7a',
          muted: '#94a3b8',
        },
        border: {
          DEFAULT: '#dde8f5',
          dark: '#b8d0ea',
        },
        success: {
          DEFAULT: '#16a34a',
          bg: '#dcfce7',
        },
        danger: {
          DEFAULT: '#dc2626',
          bg: '#fee2e2',
        },
        warn: {
          DEFAULT: '#d97706',
          bg: '#fef3c7',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        'lg': '12px',
        'xl': '18px',
        '2xl': '24px',
      },
      boxShadow: {
        DEFAULT: '0 1px 3px rgba(26,111,191,.08), 0 4px 16px rgba(26,111,191,.06)',
        lg: '0 4px 24px rgba(26,111,191,.12), 0 12px 48px rgba(26,111,191,.08)',
      }
    },
  },
  plugins: [],
}
