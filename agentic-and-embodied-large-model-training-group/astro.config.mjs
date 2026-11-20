import { defineConfig } from "astro/config";

// Production defaults match this repository’s existing GitHub Pages URL.
const base =
  process.env.GROUP_BASE_PATH ||
  "/groups/agentic-and-embodied-large-model-training-group/";
if (!base.startsWith("/") || !base.endsWith("/")) {
  throw new Error("GROUP_BASE_PATH must begin and end with /");
}

export default defineConfig({
  site: process.env.GROUP_SITE_URL || "https://mmlab-sigs.github.io",
  base,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", assets: "assets" },
  devToolbar: { enabled: false },
});
