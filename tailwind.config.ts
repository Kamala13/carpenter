import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'wood-dark': '#451a03',
        'wood-primary': '#92400e',
        'wood-light': '#d97706',
        'navy-deep': '#0f172a',
        'navy-light': '#1e293b',
      },
      backgroundImage: {
        'hero-texture': "url('https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80')",
      },
    },
  },
  plugins: [],
}
export default config
