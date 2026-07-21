/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        cormorant: ["Cormorant Upright", "serif"],
        opensans: ["Open Sans", "sans-serif"],
      },
      colors: {
        primary: "#ffc001",
        secondary: "#ff9c01",
        dark: "#1e1e1e",
        light: "#f5f5f5",
        golden: "#DCCA87",
        crimson: "#F5EFDB",
        richblack: "#0C0C0C",
        graytext: "#545454",
        graymuted: "#AAAAAA",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "3rem",
        },
      },
      screens: {
        "max-450": { max: "450px" },
        "max-650": { max: "650px" },
        "max-850": { max: "850px" },
        "max-1150": { max: "1150px" },
        "min-2000": { min: "2000px" },
      },
      keyframes: {
        "slide-bottom": {
          "0%": { transform: "translateY(-25%)" },
          "100%": { transform: "translateY(0)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 25%" },
          "25%": { backgroundPosition: "25% 50%" },
          "50%": { backgroundPosition: "50% 75%" },
          "100%": { backgroundPosition: "75% 100%" },
        },
        orbit: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        "slide-bottom":
          "slide-bottom 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both",
        "gradient-shift": "gradient-shift 15s infinite",
        orbit: "orbit 24s linear infinite",
      },
    },
  },
  plugins: [
    function ({ addComponents, theme }) {
      addComponents({
        ".p__cormorant": {
          fontFamily: "Cormorant Upright, serif",
          color: theme("colors.white"),
          fontWeight: theme("fontWeight.bold"),
          letterSpacing: "0.04em",
          textTransform: "capitalize",
          fontFeatureSettings: "'tnum' on, 'lnum' on",
          lineHeight: "29.9px",
          fontSize: "23px",
          "@screen min-2000": { fontSize: "37px", lineHeight: "67px" },
          "@screen max-650": { fontSize: "21px" },
          "@screen max-450": { fontSize: "19px" },
        },
        ".p__opensans": {
          fontFamily: "Open Sans, sans-serif",
          color: theme("colors.white"),
          fontWeight: theme("fontWeight.normal"),
          letterSpacing: "0.04em",
          textTransform: "capitalize",
          lineHeight: "28px",
          fontSize: "16px",
          "@screen min-2000": { fontSize: "30px", lineHeight: "50px" },
          "@screen max-650": { fontSize: "14px" },
          "@screen max-450": { fontSize: "12px" },
        },
        ".headtext__cormorant": {
          fontFamily: "Cormorant Upright, serif",
          color: theme("colors.golden"),
          fontSize: "64px",
          lineHeight: "83.2px",
          letterSpacing: "0.04em",
          textTransform: "capitalize",
          "@screen min-2000": { fontSize: "150px", lineHeight: "210px" },
          "@screen max-450": { fontSize: "45px", lineHeight: "70px" },
        },
        ".spoon__img": {
          width: "45px",
          "@screen min-2000": { width: "80px" },
        },
        ".section__padding": {
          padding: "4rem 6rem",
          "@screen max-850": { padding: "4rem" },
          "@screen max-650": { padding: "4rem 2rem" },
        },
        ".flex__center": {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        },
        ".app__bg": {
          backgroundImage: "url('./assets/bg.png')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "repeat",
          backgroundAttachment: "fixed",
        },
        ".app__wrapper": {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: "100vh",
          "@screen max-1150": { flexDirection: "column" },
        },
        ".app__wrapper_info": {
          flex: "1",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexDirection: "column",
        },
        ".app__wrapper_img": {
          flex: "1",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginLeft: "2rem",
          "@screen max-1150": { margin: "5rem 0 0 0" },
          "& img": {
            width: "80%",
            "@screen max-1150": { width: "100%" },
          },
        },
        ".app__wrapper_img-reverse": {
          justifyContent: "flex-start",
          marginRight: "2rem",
          "@screen max-1150": { margin: "0 0 5rem 0" },
        },
      });
    },
  ],
}
