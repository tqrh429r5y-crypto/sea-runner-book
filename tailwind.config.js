/** @type {import('tailwindcss').Config} */
export default {
  // effetti "al passaggio del mouse" (hover:) solo dove c'è davvero un mouse:
  // sul telefono, scorrendo con il dito sopra un pulsante, si illuminava e si spegneva (Luca, 10/12)
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
