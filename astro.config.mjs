// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Deploy targets:
//   user site  (repo "mayanksharma7804.github.io")  -> SITE_URL default, BASE_PATH "/"
//   project site (repo "portfolio")                 -> BASE_PATH "/portfolio"
const site = process.env.SITE_URL ?? "https://mayanksharma7804.github.io";
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  build: { inlineStylesheets: "auto" },
  image: { responsiveStyles: true },
});
