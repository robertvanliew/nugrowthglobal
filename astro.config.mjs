// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "never" },
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Keep every script external so a strict CSP (script-src 'self') holds
    build: { assetsInlineLimit: 0 },
  },
});
