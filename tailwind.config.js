/** @type {import('tailwindcss').Config} */
export default { darkMode: 'class', content: ['./index.html','./src/**/*.{js,jsx}'], theme: { extend: { fontFamily: { sans: ['Lexend Deca','sans-serif'], mono: ['JetBrains Mono','monospace'] }, colors: { ember: 'oklch(0.7283 0.1633 34.8025)' }, borderRadius: { frame: '0.5rem' } } }, plugins: [] };
