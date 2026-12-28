import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { profile } from "./src/content.ts";

export default defineConfig({
  base: "/sunflower-portfolio/",
  plugins: [
    react(),
    {
      name: "metadata",
      transformIndexHtml(html) {
        return html
          .replace("__TITLE__", profile.title)
          .replace("__SUMMARY__", profile.summary);
      },
    },
  ],
});
