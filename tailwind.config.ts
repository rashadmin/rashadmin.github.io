import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#091524", paper: "#f5f3ed", sun: "#fecc5c", cobalt: "#1557a2" } } },
  plugins: [],
};

export default config;
