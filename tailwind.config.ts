import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cyberpunk Dark Theme
        background: '#0a0a0f',
        foreground: '#e0e0e0',
        card: '#12121a',
        muted: '#1c1c2e',
        'muted-foreground': '#6b7280',
        accent: '#00ff88',
        'accent-secondary': '#ff00ff',
        'accent-tertiary': '#00d4ff',
        border: '#2a2a3a',
        input: '#12121a',
        ring: '#00ff88',
        destructive: '#ff3366',
      },
      fontFamily: {
        heading: ['"Orbitron"', '"Share Tech Mono"', 'monospace'],
        body: ['"JetBrains Mono"', '"Fira Code"', '"Consolas"', 'monospace'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      fontSize: {
        'heading-xl': ['clamp(0.875rem, 2.5vw, 7rem)', { lineHeight: '1' }],
        'heading-lg': ['clamp(0.7rem, 2vw, 5rem)', { lineHeight: '1' }],
        'heading-md': ['clamp(0.65rem, 1.8vw, 3rem)', { lineHeight: '1' }],
        'heading-sm': ['clamp(0.55rem, 1.3vw, 1.5rem)', { lineHeight: '1.2' }],
      },
      letterSpacing: {
        'widest': '0.2em',
        'wider': '0.1em',
      },
      boxShadow: {
        'neon': '0 0 5px #00ff88, 0 0 10px #00ff8840',
        'neon-sm': '0 0 3px #00ff88, 0 0 6px #00ff8830',
        'neon-lg': '0 0 10px #00ff88, 0 0 20px #00ff8860, 0 0 40px #00ff8830',
        'neon-secondary': '0 0 5px #ff00ff, 0 0 20px #ff00ff60',
        'neon-tertiary': '0 0 5px #00d4ff, 0 0 20px #00d4ff60',
      },
      animation: {
        'glitch': 'glitch 0.3s ease-in-out infinite',
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
        'scan-lines': 'scan-lines 8s linear infinite',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        'pulse-neon': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'scan-lines': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100%' },
        },
      },
      clipPath: {
        'chamfer-sm': 'polygon(0 5px, 5px 0, calc(100% - 5px) 0, 100% 5px, 100% calc(100% - 5px), calc(100% - 5px) 100%, 5px 100%, 0 calc(100% - 5px))',
        'chamfer-md': 'polygon(0 10px, 10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px))',
        'chamfer-lg': 'polygon(0 15px, 15px 0, calc(100% - 15px) 0, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0 calc(100% - 15px))',
      },
    },
  },
  plugins: [],
}

export default config
