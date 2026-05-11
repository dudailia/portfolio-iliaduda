import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)'],
        display: ['var(--font-syne)'],
        mono: ['var(--font-jetbrains)'],
      },
    },
  },
}
export default config
