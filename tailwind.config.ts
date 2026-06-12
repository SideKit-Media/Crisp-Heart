/*
 * Tailwind v4 reads theme tokens from app/globals.css (@theme directive).
 * This file is kept for tooling compatibility but is effectively empty —
 * all colors, fonts, and keyframes live in globals.css.
 */
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};

export default config;
