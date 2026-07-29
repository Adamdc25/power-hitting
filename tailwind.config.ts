import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        archivo: ["var(--font-archivo)", "system-ui", "sans-serif"],
        "ibm-plex-mono": ["var(--font-ibm-plex-mono)", "monospace"],
      },
      colors: {
        // TODO: Add colour tokens from brief
      },
      borderRadius: {
        // TODO: Add border radius scale from brief
      },
      boxShadow: {
        // TODO: Add shadow config from brief
      },
    },
  },
  plugins: [],
};

export default config;
