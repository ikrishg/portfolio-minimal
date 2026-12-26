import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Served from GitHub Pages at https://ikrishg.github.io/portfolio-minimal/
  site: "https://ikrishg.github.io",
  integrations: [sitemap(), react()],
  base: "/portfolio-minimal",
  vite: {
    plugins: [tailwindcss()],
  },
});
