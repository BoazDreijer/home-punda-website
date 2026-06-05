import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Warm neutral base — calm, expensive
        bone: "#F6F1E8",
        cream: "#FBF7EE",
        sand: "#E9DFCC",
        oat: "#D8CBB2",
        ink: "#1F1A14",      // primary text — deep warm black-brown
        graphite: "#3A332A",
        mist: "#8C8273",     // muted body / labels

        // Brand accent — dark green family, paired with the cream/beige neutrals
        forest: "#234B33",     // primary dark green
        forestDeep: "#15301E", // deeper variant for AA-contrast text on cream
        sage: "#8FA08D"        // muted light sage for subtle highlights
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui"]
      },
      letterSpacing: {
        tightish: "-0.015em",
        widest2: "0.22em"
      },
      maxWidth: {
        prose2: "62ch"
      },
      boxShadow: {
        soft: "0 30px 80px -40px rgba(31,26,20,0.25)"
      },
      borderRadius: {
        arch: "999px 999px 12px 12px"
      },
      transitionTimingFunction: {
        ease: "cubic-bezier(0.22,0.61,0.36,1)"
      }
    }
  },
  plugins: []
};
export default config;
