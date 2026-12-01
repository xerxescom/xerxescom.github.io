import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: "static",
  vite: { plugins: [tailwind()] },
});
