/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Smart Hand Pro Solutions Brand Palette
                'smart-blue': '#00A0E3',
                'energy-yellow': '#FFD100',
                'pro-green': '#8CC63F',
                'heat-orange': '#F15A29',
                'cool-teal': '#00B5AD',
                'deep-blue': '#2E5984',
                // System Neutrals
                'charcoal': '#333333',
                'paper': '#E8E4DD', // From Preset C base
                'off-white': '#F5F3EE',
            },
            fontFamily: {
                sans: ['"Space Grotesk"', 'Montserrat', 'sans-serif'],
                serif: ['"DM Serif Display"', 'serif'],
                mono: ['"Space Mono"', 'monospace'],
            },
            borderRadius: {
                '2xl': '2rem',
                '3xl': '3rem',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
