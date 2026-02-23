import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E08E55', // Burnt Orange - The Assignment brand color
        cream: {
          50: '#FAF7F2',   // Lightest - main backgrounds
          100: '#F5F0E8',  // Subtle section backgrounds
          200: '#EDE8E0',  // Input fields, secondary backgrounds
          300: '#DDD4CA',  // Light borders
          400: '#CBBFB3',  // Input borders, dividers
          500: '#A89A8D',  // Muted text
          600: '#6B6259',  // Secondary text (warm)
        },
        warm: {
          800: '#3A3430',  // Dark backgrounds
          900: '#2A261E',  // Darkest backgrounds
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
export default config
