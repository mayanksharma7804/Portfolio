// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Deploy targets:
//   this repo ("Portfolio") is a project site      -> https://mayanksharma7804.github.io/Portfolio/
//   user site  (repo "mayanksharma7804.github.io")  -> BASE_PATH "/"

const site = process.env.SITE_URL ?? "https://mayanksharma7804.github.io";
const base = process.env.BASE_PATH ?? "/Portfolio";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  build: { inlineStylesheets: "auto" },
  image: { responsiveStyles: true },
});
