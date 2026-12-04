import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import portfolio from "./portfolio.config.json" with { type: "json" };

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-meta",
      transformIndexHtml(html) {
        return html
          .replace(
            /<title>.*?<\/title>/,
            `<title>${escapeHtml(portfolio.site.title)}</title>`,
          )
          .replace(
            /(<meta name="description" content=")[^"]*("\s*\/?>)/,
            (_, before, after) =>
              `${before}${escapeHtml(portfolio.site.description)}${after}`,
          )
          .replace(
            /(<meta property="og:title" content=")[^"]*("\s*\/?>)/,
            (_, before, after) =>
              `${before}${escapeHtml(portfolio.site.title)}${after}`,
          )
          .replace(
            /(<meta property="og:description" content=")[^"]*("\s*\/?>)/,
            (_, before, after) =>
              `${before}${escapeHtml(portfolio.site.description)}${after}`,
          );
      },
    },
  ],
});
