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

        // Punda accents — colorful but composed
        coral: "#E89B86",    // soft pastel coral/blush
        ochre: "#C99457",    // marigold / ochre
        teal: "#3E8C8A",     // Caribbean teal
        sky: "#9DBDD3",      // dusty sky blue
        // Deeper variants for AA contrast on text
        coralDeep: "#B7654E",
        tealDeep: "#2A6664",
        ochreDeep: "#8A5F2B"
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
