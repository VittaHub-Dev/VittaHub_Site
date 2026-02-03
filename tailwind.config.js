/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            },
            colors: {
                vitta: {
                    green: '#00FF85', // Spring Green from Logo
                    greenHover: '#34D399',
                    cyan: '#00D9FF', // Cyan/Blue from Logo
                    darkBlue: '#020B14', // Deep Blue-Black background
                    black: '#050505',
                    darkGray: '#121212',
                    surface: '#0A0A0A'
                }
            },
            backgroundImage: {
                'hero-gradient': 'radial-gradient(circle at top center, #002840 0%, #050505 60%)',
                'section-gradient': 'radial-gradient(ellipse at center, #02101a 0%, #000000 100%)',
                'card-gradient': 'linear-gradient(180deg, rgba(18,18,18,0.8) 0%, rgba(10,10,10,1) 100%)',
                'logo-gradient': 'linear-gradient(135deg, #00FF85 0%, #00D9FF 100%)',
            }
        }
    },
    plugins: [],
};
