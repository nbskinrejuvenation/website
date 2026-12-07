import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Desert Glow — warm neutral palette
        brand: {
          50: '#F5EFE9',
          100: '#F0E8E0',
          200: '#E6D9CD',
          300: '#C4AD9B',
          400: '#B49A88',
          500: '#9D7965',
          600: '#9D7965',
          700: '#806452',
          800: '#69574B',
          900: '#51443B',
          950: '#51443B',
        },
        cream: {
          DEFAULT: '#F5EFE9',
          dark: '#F0E8E0',
        },
        sand: {
          DEFAULT: '#F0E8E0',
          dark: '#E6D9CD',
        },
        ink: {
          DEFAULT: '#51443B',
          muted: '#76665B',
          faint: '#9A8976',
        },
        // Legacy sage tokens mapped to warm neutrals for existing components
        sage: {
          50: '#F5EFE9',
          100: '#F5EFE9',
          200: '#F0E8E0',
          300: '#E6D9CD',
          400: '#C4AD9B',
          500: '#A48774',
          600: '#A48774',
          700: '#9D7965',
          800: '#806452',
          900: '#51443B',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(42, 38, 36, 0.08)',
        card: '0 2px 16px -2px rgba(42, 38, 36, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
