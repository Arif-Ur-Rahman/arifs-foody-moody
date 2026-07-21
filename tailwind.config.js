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
      // Keep these as plain min-width strings. Object-form screens (e.g.
      // `{ max: "650px" }`) make Tailwind disable the `min-[…]`/`max-[…]`
      // arbitrary variants entirely, and this project relies on those
      // throughout its markup.
      screens: {
        "min-2000": "2000px",
      },
      // ---------------------------------------------------------------
      // Before putting a transform-animating class on an element, read this.
      //
      // These animate `transform`: fade-up, fade-down, slide-in-left,
      // slide-in-right, zoom-in, zoom-in-centered, blur-in, pop-in, pop,
      // float, ripple, slide-bottom, orbit, spin-slow (plus Tailwind's own
      // spin/bounce/ping). They all run with `both` fill, so the animated
      // transform persists after the animation ends. That has three effects
      // beyond the visible motion, each of which has already caused a bug
      // here:
      //
      //   1. It REPLACES any transform utility on the same element.
      //      `-translate-x-1/2` centring and `hover:scale-*` are silently
      //      dropped. Move them to a child, or carry the transform inside the
      //      keyframes (see `zoom-in-centered`).
      //   2. It CREATES A STACKING CONTEXT, trapping descendants' z-index
      //      inside the element. Give the element an explicit z-index if
      //      anything inside it needs to paint above the rest of the page.
      //   3. It BECOMES THE CONTAINING BLOCK for `position: fixed`
      //      descendants, re-anchoring them from the viewport to this
      //      element. Never put one on an ancestor of a fixed overlay.
      //
      // These are transform-free and safe on layout-critical elements:
      // fade-in (opacity), glow-pulse (box-shadow), shimmer and
      // gradient-shift (background-position).
      // ---------------------------------------------------------------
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

        // --- Entrance moves, used by <Reveal> for scroll-triggered reveals.
        // All of them run with `both` fill so the element sits at its "0%"
        // state through the animation-delay instead of flashing in first.
        "fade-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-down": {
          from: { opacity: "0", transform: "translateY(-30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-48px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(48px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "zoom-in": {
          from: { opacity: "0", transform: "scale(0.92)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        // For elements centred with `-translate-x-1/2 -translate-y-1/2`. A
        // running animation replaces the whole `transform` property, so the
        // centring has to be carried inside the keyframes or the element
        // jumps to being positioned by its top-left corner.
        "zoom-in-centered": {
          from: { opacity: "0", transform: "translate(-50%, -50%) scale(0.92)" },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
        "blur-in": {
          from: { opacity: "0", filter: "blur(14px)", transform: "translateY(14px)" },
          to: { opacity: "1", filter: "blur(0)", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.92) translateY(-14px)" },
          "60%": { opacity: "1", transform: "scale(1.02) translateY(0)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },

        // --- Ambient / attention moves.
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 3em rgba(255, 128, 0, 0.7)" },
          "50%": { boxShadow: "0 0 5.5em rgba(255, 166, 51, 0.95)" },
        },
        pop: {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.45)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)" },
        },
        ripple: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(2.1)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        "slide-bottom":
          "slide-bottom 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both",
        "gradient-shift": "gradient-shift 15s infinite",
        orbit: "orbit 24s linear infinite",

        // `cubic-bezier(0.22, 1, 0.36, 1)` is the house easing — a soft
        // ease-out that settles without overshooting.
        "fade-up": "fade-up 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-down": "fade-down 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 1s ease-out both",
        "slide-in-left":
          "slide-in-left 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slide-in-right":
          "slide-in-right 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "zoom-in": "zoom-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "zoom-in-centered":
          "zoom-in-centered 1.2s cubic-bezier(0.22, 1, 0.36, 1) both",
        "blur-in": "blur-in 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pop-in": "pop-in 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 4s ease-in-out infinite",
        pop: "pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        ripple: "ripple 2.4s ease-out infinite",
        shimmer: "shimmer 4s linear infinite",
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
          "@media (max-width: 650px)": { fontSize: "21px" },
          "@media (max-width: 450px)": { fontSize: "19px" },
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
          "@media (max-width: 650px)": { fontSize: "14px" },
          "@media (max-width: 450px)": { fontSize: "12px" },
        },
        ".headtext__cormorant": {
          fontFamily: "Cormorant Upright, serif",
          color: theme("colors.golden"),
          fontSize: "64px",
          lineHeight: "83.2px",
          letterSpacing: "0.04em",
          textTransform: "capitalize",
          "@screen min-2000": { fontSize: "150px", lineHeight: "210px" },
          "@media (max-width: 650px)": { fontSize: "48px", lineHeight: "62px" },
          "@media (max-width: 450px)": { fontSize: "36px", lineHeight: "48px" },
        },
        ".spoon__img": {
          width: "45px",
          "@screen min-2000": { width: "80px" },
        },

        // The site-wide call-to-action. Was an inline `customButton` string
        // copy-pasted across the containers; it now lives here so the lift +
        // gold sheen on hover stay identical everywhere.
        ".btn__foody": {
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          display: "inline-block",
          width: "auto",
          cursor: "pointer",
          borderRadius: "5px",
          border: "2px solid #1b1c1b",
          backgroundColor: "#202320",
          padding: "0.625rem 1.25rem",
          textAlign: "center",
          fontSize: "1rem",
          fontWeight: theme("fontWeight.bold"),
          textTransform: "uppercase",
          color: theme("colors.white"),
          transition:
            "transform 300ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
          "&::before": {
            content: "''",
            position: "absolute",
            top: "0",
            left: "-130%",
            zIndex: "-1",
            height: "100%",
            width: "60%",
            transform: "skewX(-20deg)",
            background:
              "linear-gradient(90deg, transparent, rgba(220, 202, 135, 0.5), transparent)",
          },
          "&:hover": {
            borderColor: "#5e0404",
            backgroundColor: "#981905",
            transform: "translateY(-3px)",
            boxShadow: "0 12px 26px -10px rgba(152, 25, 5, 0.85)",
          },
          "&:hover::before": { animation: "sheen 0.9s ease-in-out" },
          "&:active": { transform: "translateY(-1px)" },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "background-color 300ms ease, border-color 300ms ease",
            "&:hover": { transform: "none" },
            "&:hover::before": { animation: "none" },
          },
        },

        // Navbar links: a gold rule that wipes in from the left on hover and
        // back out to the right on leave.
        ".nav__link": {
          position: "relative",
          "&::after": {
            content: "''",
            position: "absolute",
            left: "0",
            bottom: "-6px",
            height: "2px",
            width: "100%",
            transform: "scaleX(0)",
            transformOrigin: "right center",
            borderRadius: "2px",
            background:
              "linear-gradient(90deg, #DCCA87, #ff8a00, #DCCA87)",
            transition: "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
          },
          "&:hover::after": { transform: "scaleX(1)", transformOrigin: "left center" },
          "@media (prefers-reduced-motion: reduce)": {
            "&::after": { transition: "none" },
          },
        },

        // Gold foil that travels across a heading. Needs a background-clip
        // text fill, so it can't be expressed as plain utilities.
        ".text__shimmer": {
          backgroundImage:
            "linear-gradient(100deg, #DCCA87 20%, #FFF6DA 40%, #DCCA87 60%)",
          backgroundSize: "200% auto",
          backgroundClip: "text",
          "-webkit-background-clip": "text",
          color: "transparent",
        },
        ".section__padding": {
          padding: "4rem 6rem",
          "@media (max-width: 850px)": { padding: "4rem" },
          "@media (max-width: 650px)": { padding: "4rem 2rem" },
          "@media (max-width: 450px)": { padding: "3rem 1.25rem" },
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
          "@media (max-width: 1150px)": { flexDirection: "column" },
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
          "@media (max-width: 1150px)": { margin: "5rem 0 0 0" },
          "& img": {
            width: "80%",
            "@media (max-width: 1150px)": { width: "100%" },
          },
        },
        ".app__wrapper_img-reverse": {
          justifyContent: "flex-start",
          marginRight: "2rem",
          "@media (max-width: 1150px)": { margin: "0 0 5rem 0" },
        },
      });
    },
  ],
}
