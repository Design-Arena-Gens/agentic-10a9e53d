import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        neonPink: "#FF5BEF",
        neonBlue: "#4DBFFF",
        neonPurple: "#9F7BFF",
        neonGreen: "#65FFC9"
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(101,255,201,0.25), transparent 45%), radial-gradient(circle at 80% 10%, rgba(79,191,255,0.2), transparent 40%), radial-gradient(circle at 50% 80%, rgba(159,123,255,0.25), transparent 50%)"
      },
      boxShadow: {
        "glass-lg": "0 40px 80px -20px rgba(79, 191, 255, 0.4)"
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
