import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#080808",
                foreground: "#FAFAFA",
                primary: {
                    DEFAULT: "#D4AF37", // Metallic gold
                    foreground: "#000000",
                },
                luxury: {
                    50: "#FDFBF7",
                    100: "#F7F2E9",
                    200: "#EBE0CD",
                    300: "#DECDB1",
                    400: "#C4A67B",
                    500: "#A9844B",
                    600: "#8B6533",
                    700: "#6A4A28",
                    800: "#49311D",
                    900: "#2B1D12",
                },
                accent: {
                    DEFAULT: "#D4AF37",
                },
                border: "rgba(255,255,255,0.08)",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["Bodoni Moda", "serif"],
                stardom: ["Stardom", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
            backgroundImage: {
                'blueprint-grid': "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
            }
        },
    },
    plugins: [],
}

export default config