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
          50: '#FAF6F0',
          100: '#EDE0CF',
          200: '#D9BFA0',
          300: '#C4956A',
          400: '#B47D55',
          500: '#A0614A',
          600: '#89503B',
          700: '#704432',
          800: '#58392A',
          900: '#493125',
          950: '#3D2B1F',
        },
        cream: {
          DEFAULT: '#FAF6F0',
          dark: '#EDE0CF',
        },
        sand: {
          DEFAULT: '#EDE0CF',
          dark: '#D9BFA0',
        },
        ink: {
          DEFAULT: '#3D2B1F',
          muted: '#70594A',
          faint: '#947C69',
        },
        // Legacy sage tokens mapped to warm neutrals for existing components
        sage: {
          50: '#FAF6F0',
          100: '#F5EDE2',
          200: '#EDE0CF',
          300: '#D9BFA0',
          400: '#C4956A',
          500: '#A0614A',
          600: '#A0614A',
          700: '#89503B',
          800: '#704432',
          900: '#3D2B1F',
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
