/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                hand: ['"Patrick Hand"', 'cursive'],
            },
            colors: {
                // Peach pastel palette matching the design image
                peach: {
                    50: '#fff9f3',
                    100: '#fff0e0',
                    200: '#ffe5cc',
                    300: '#ffcba4',  // panel / card base (warm peach)
                    400: '#ffb07a',
                    500: '#ff8c50',
                    600: '#e06030',
                    700: '#b8441a',
                },
                cream: {
                    50: '#fffdf5',
                    100: '#fff8e6',  // page background (cream-yellow)
                    200: '#fff3d0',
                    300: '#fee9b0',
                },
                task: {
                    row: '#fde8d0',  // individual task row
                    check: '#d4956a', // checkbox dots
                },
                brown: {
                    DEFAULT: '#6b3f2a', // main text
                    light: '#9b6d54',
                    dark: '#3d1e0f',
                },
                pink: {
                    pastel: '#f9c4c4',
                    deep: '#e88a8a',
                },
            },
            borderRadius: {
                xl: '1rem',
                '2xl': '1.25rem',
                '3xl': '1.75rem',
                '4xl': '2rem',
            },
            boxShadow: {
                card: '0 4px 20px 0 rgba(180, 100, 60, 0.12)',
                soft: '0 2px 12px 0 rgba(180, 100, 60, 0.08)',
                inner: 'inset 0 2px 8px 0 rgba(180, 100, 60, 0.10)',
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'bounce-soft': 'bounceSoft 0.4s ease-out',
                'wiggle': 'wiggle 0.5s ease-in-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                bounceSoft: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.06)' },
                },
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                },
            },
        },
    },
    plugins: [],
};
