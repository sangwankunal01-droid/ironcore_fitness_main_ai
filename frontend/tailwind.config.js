/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'surface': '#121314',
        'surface-dim': '#121314',
        'surface-bright': '#39393a',
        'surface-container-lowest': '#0d0e0f',
        'surface-container-low': '#141619',
        'surface-container': '#1a1d21',
        'surface-container-high': '#24292f',
        'surface-container-highest': '#2e353d',
        'on-surface': '#e3e2e3',
        'on-surface-variant': '#9ba3af',
        'outline': '#ac897e',
        'outline-variant': '#5c4037',
        'primary': '#ff5500',
        'primary-container': '#ff5708',
        'on-primary': '#5c1900',
        'on-primary-container': '#511500',
        'secondary': '#ff6a00',
        'secondary-container': '#ff6a00',
        'secondary-fixed': '#ffdbcc',
        'tertiary': '#c2c7ce',
        'tertiary-container': '#8c9198',
        'error': '#ffb4ab',
        'background': '#0c0d0e'
      },
      fontFamily: {
        'headline-lg': ['Barlow Condensed', 'sans-serif'],
        'headline-md': ['Barlow Condensed', 'sans-serif'],
        'headline-sm': ['Barlow Condensed', 'sans-serif'],
        'display-xl': ['Barlow Condensed', 'sans-serif'],
        'body-lg': ['Space Grotesk', 'sans-serif'],
        'body-md': ['Space Grotesk', 'sans-serif'],
        'body-sm': ['Space Grotesk', 'sans-serif'],
        'title-lg': ['Space Grotesk', 'sans-serif'],
        'title-md': ['Space Grotesk', 'sans-serif'],
        'label-mono-lg': ['JetBrains Mono', 'monospace'],
        'label-mono-sm': ['JetBrains Mono', 'monospace'],
        'mono-spec': ['JetBrains Mono', 'monospace']
      },
      spacing: {
        'gutter': '1.5rem',
        'gutter-mobile': '1rem',
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2.5rem'
      }
    },
  },
  plugins: [],
};
