import type { Config } from 'tailwindcss'
import { siteConfig } from './config/site-config'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: siteConfig.primaryColor,
          50: siteConfig.primaryColor + '0d',
          100: siteConfig.primaryColor + '1a',
          200: siteConfig.primaryColor + '33',
          500: siteConfig.primaryColor,
          600: siteConfig.primaryColor + 'e6',
          700: siteConfig.primaryColor + 'cc',
        },
        accent: {
          DEFAULT: siteConfig.accentColor,
          500: siteConfig.accentColor,
          600: siteConfig.accentColor + 'e6',
        },
      },
    },
  },
  plugins: [],
}
export default config
