/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neutral Colors
        Neutral: "hsl(0, 0%, 100%)",
        Neutral300: "hsl(252, 6%, 83%)",
        Neutral500: "hsl(245, 15%, 58%)",
        Neutral700: "hsl(245, 19%, 35%)",
        Neutral900: "hsl(248, 70%, 10%)",

        // Primary Colors
        Orange500: "hsl(7, 88%, 67%)",
        Orange700: "hsl(7, 71%, 60%)",

        // Gradient for text
        Gradient: "hsl(7, 86%, 67%) to hsl(0, 0%, 100%)",
      },
    },
  },
  plugins: [],
};
