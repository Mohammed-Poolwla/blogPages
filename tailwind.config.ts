import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        body: "var(--body)",
        link: "var(--link)",
        rule: "var(--rule)",
        mist: "var(--mist)",
        brand: "var(--cyan)",
        signal: "var(--signal)",
      },
    },
  },
  plugins: [],
};
export default config;
