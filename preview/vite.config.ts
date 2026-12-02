import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// GitHub Pages serves the site at /<repo-name>/
const REPO = "claude-reel";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: `/${REPO}/`,
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 2000,
  },
});
