/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent:   '#ff3300',
        content:  '#ffffff',
        outer:    '#f6f6f6',
        body:     '#333333',
        heading:  '#111111',
        muted:    '#888888',
        subtle:   '#999999',
        dimmed:   '#666666',
        border:   '#dddddd',
      },
      fontFamily: {
        garamond: ['"EB Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
      },
      maxWidth: {
        content: '1100px',
      },
    },
  },
  plugins: [],
}
