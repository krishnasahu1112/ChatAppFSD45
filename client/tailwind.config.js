/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  // 1. Add the FlyonUI plugin
  plugins: [require("flyonui"), require("flyonui/plugin")],
  
  // 2. Enable the themes you want to use
  flyonui: {
    themes: [
      "light", "dark", "claude", "spotify", "vscode", "black", 
      "corporate", "ghibli", "gourmet", "luxury", "mintlify", 
      "pastel", "perplexity", "shadcn", "slack", "soft", "valorant"
    ]
  }
}
