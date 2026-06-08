import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#20232a",
        mist: "#eef3f4",
        brand: {
          DEFAULT: "#314f43",
          dark: "#22382f",
          soft: "#dfe9e3"
        },
        clay: "#c47b52",
        gold: "#d6a24a",
        steel: "#65717a"
      },
      boxShadow: {
        finder: "0 18px 60px rgba(20, 26, 31, 0.22)",
        panel: "0 12px 32px rgba(20, 26, 31, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
