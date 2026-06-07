import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#fff8ed",
        pearl: "#fbf1e2",
        sand: "#ead4b7",
        champagne: "#c99d52",
        oldgold: "#a6762d",
        oud: "#6f492b",
        espresso: "#4d3525",
        rosewood: "#9f6f61",
        sage: "#8a9272",
      },
      fontFamily: {
        arabic: ["Tajawal", "Cairo", "sans-serif"],
        names: ["Cormorant Garamond", "Playfair Display", "serif"],
      },
      boxShadow: {
        silk: "0 24px 80px rgba(116, 79, 38, 0.18)",
        gold: "0 18px 48px rgba(178, 124, 43, 0.22)",
        paper: "0 22px 50px rgba(99, 63, 28, 0.2)",
      },
      backgroundImage: {
        "soft-radial":
          "radial-gradient(circle at center, rgba(255,255,255,0.92), rgba(244,222,190,0.38) 45%, rgba(202,157,82,0.16) 100%)",
        "paper-wash":
          "linear-gradient(135deg, rgba(255,248,237,0.94), rgba(244,226,198,0.72))",
      },
    },
  },
  plugins: [],
} satisfies Config;
