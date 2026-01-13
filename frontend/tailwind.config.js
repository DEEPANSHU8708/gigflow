module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#14b8a6',
        secondary: '#a855f7',
        accent: '#06b6d4',
        dark: '#0f172a',
      },
      boxShadow: {
        glow: '0 10px 25px -5px rgba(20,184,166,0.35), 0 8px 10px -6px rgba(168,85,247,0.25)',
      },
      backgroundImage: {
        'radial': 'radial-gradient(var(--tw-gradient-stops))',
        'brand': 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 40%, #a855f7 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
