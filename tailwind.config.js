/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'md': '768px',   // Tablet
        'lg': '1280px',  // Desktop
        'xl': '1920px',  // Wide / 4K
      },
      colors: {
        // Tokens Primitive (do Figma)
        primary: {
          500: '#D7FF00',
        },
        secondary: {
          50: '#E7E8EA',
          900: '#060A11',
        },
        surface: {
          500: '#FFFFFF',
        },
        background: {
          400: '#F5F6F8',
        },
        neutral: {
          0: '#ffffff',
          300: '#e5e7eb',
          400: '#d1d5db',
          500: '#9ca3af',
          1100: '#080b12',
        },
        brand: {
          700: '#c4e703',
        },
        blue: {
          600: '#2a89ef',
        },
        green: {
          600: '#15be78',
        },
        red: {
          600: '#e61e32',
        },
      },
      spacing: {
        '0': '0',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '20': '20px',
        '24': '24px',
        '32': '32px',
        '56': '56px',
        '72': '72px',
      },
      borderRadius: {
        '2': '2px',
        '20': '20px',
        '100': '100px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Heading/Medium: 28px, line-height 36
        'heading-md': ['28px', { lineHeight: '36px', fontWeight: '700' }],
        // Heading/Small: 24px, line-height 32
        'heading-sm': ['24px', { lineHeight: '32px', fontWeight: '700' }],
        // Heading/X-Small: 20px, line-height 28
        'heading-xs': ['20px', { lineHeight: '28px', fontWeight: '700' }],
        // Label/Large: 18px, line-height 24
        'label-lg': ['18px', { lineHeight: '24px', fontWeight: '600' }],
        // Label/Medium: 16px, line-height 20
        'label-md': ['16px', { lineHeight: '20px', fontWeight: '600' }],
        // Label/Small: 14px, line-height 16
        'label-sm': ['14px', { lineHeight: '16px', fontWeight: '600' }],
        // Label/X-Small: 12px, line-height 16
        'label-xs': ['12px', { lineHeight: '16px', fontWeight: '600' }],
        // Paragraph/Large: 18px, line-height 28
        'paragraph-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        // Paragraph/Small: 14px, line-height 20
        'paragraph-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        // Paragraph/X-Small: 12px, line-height 20
        'paragraph-xs': ['12px', { lineHeight: '20px', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}
