/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundSize: {
        'custom': '50% 50%', 
      },
     colors: { // Corrected from 'color' to 'colors'
        'custom-green': '#2fcf9e',
        'custom-blue': '#2a8dfc',
        'custom-pink': '#e95dab',
        'custom-yellow': '#FACC16',
      },
    },
  },
  // daisyui: {
  //   themes: [
  //     {
  //       mytheme: {
  //         primary: "#EAB308",
  //         secondary: "#ff00ff",
  //       },
  //     },
  //   ],
  // },
  plugins: [require("daisyui")],
};
