import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/portfolio/",
  build: {
    outDir: "docs",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        privacy: resolve(__dirname, "privacy/index.html"),
      },
    },
  },
});
