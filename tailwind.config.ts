import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
        },
        brand: {
          DEFAULT: '#313166',
          light: '#42428b',
          dark: '#2c2c51',
          accent: '#5b4e96',
          muted: '#3d3557',
          secondary: '#DEB058',
        },
        muted: {
          DEFAULT: '#6A7282',
          light: '#9CA3AF',
        },
        teal: {
          muted: 'rgba(108, 160, 143, 0.10)',
        },
        error: '#ef4444',
        success: '#10b981',
        warning: '#f59e0b',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        'futura-pt': ['"Futura PT"', 'sans-serif'],
        'joanna-sans': ['"Joanna Sans Nova"', 'sans-serif'],
        'joanna-nova': ['"Joanna Sans Nova"'],
      },
      fontWeight: {
        'futura-book': '400',
        'futura-medium': '500',
        'futura-demi': '600',
        'futura-heavy': '800',
        'joanna-book': '300',
        'joanna-regular': '400',
        'joanna-medium': '500',
        'joanna-bold': '700',
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      zIndex: {
        dropdown: '1000',
        sticky: '1020',
        fixed: '1030',
        'modal-backdrop': '1040',
        modal: '1050',
        popover: '1060',
        tooltip: '1070',
      },
    },
  },
  plugins: [],
};

export default config;
