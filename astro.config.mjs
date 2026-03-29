import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Live site: https://garethtyler2.github.io/harris-property-site/
// Docs: https://docs.astro.build/en/guides/deploy/github/
const site = "https://garethtyler2.github.io";
const base = "/harris-property-site/";

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  output: "static",
});
