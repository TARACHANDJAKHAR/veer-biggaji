import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: '#FF9933',
          light: '#FFB366',
          dark: '#E67E22',
        },
        maroon: {
          DEFAULT: '#800000',
          light: '#990000',
        },
        golden: {
          DEFAULT: '#FFD700',
          light: '#FFE44D',
        },
        cream: {
          DEFAULT: '#FFFDD0',
          light: '#FFFFE0',
          dark: '#F5F5DC',
        },
        brown: {
          DEFAULT: '#8B4513',
          light: '#A0522D',
          dark: '#4A2511',
        }
      },
      fontFamily: {
        heading: ['var(--font-yatra-one)', 'serif'],
        sans: ['var(--font-mukta)', 'sans-serif'],
      },
      backgroundImage: {
        'mandala-pattern': "url('/patterns/mandala.svg')",
      }
    },
  },
  plugins: [],
};
export default config;
