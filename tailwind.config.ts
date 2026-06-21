import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        directcare: {
          bg: "#FAFAFA",
          navy: "#071A2F",
          emerald: "#10B981",
          cyan: "#22D3EE",
          charcoal: "#0F172A"
        }
      },
      boxShadow: {
        glass: "0 24px 70px rgba(15, 23, 42, 0.12)",
        soft: "0 12px 32px rgba(15, 23, 42, 0.08)"
      },
      borderRadius: {
        glass: "28px"
      }
    }
  },
  plugins: []
};

export default config;
