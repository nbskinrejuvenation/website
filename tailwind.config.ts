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
          50: '#FAF8F3',
          100: '#F0E7DA',
          200: '#E3D3BE',
          300: '#C5B29A',
          400: '#B09B82',
          500: '#78634F',
          600: '#78634F',
          700: '#665443',
          800: '#594A3B',
          900: '#493D32',
          950: '#493D32',
        },
        cream: {
          DEFAULT: '#FAF8F3',
          dark: '#F0E7DA',
        },
        sand: {
          DEFAULT: '#F0E7DA',
          dark: '#E3D3BE',
        },
        ink: {
          DEFAULT: '#493D32',
          muted: '#786957',
          faint: '#9A8976',
        },
        // Legacy sage tokens mapped to warm neutrals for existing components
        sage: {
          50: '#FAF8F3',
          100: '#F5EFE6',
          200: '#F0E7DA',
          300: '#E3D3BE',
          400: '#C5B29A',
          500: '#8C7763',
          600: '#8C7763',
          700: '#78634F',
          800: '#665443',
          900: '#493D32',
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
