import { defineConfig } from "astro/config";

export default defineConfig({
  site:
    process.env.SITE_URL ||
    process.env.CF_PAGES_URL ||
    "https://xerxescom.github.io",
  output: "static",
});
