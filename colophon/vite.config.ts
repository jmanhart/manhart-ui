import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// Dev-only showcase for manhart-ui. Aliases the package name to the library
// source so the colophon always reflects the current components in lockstep —
// no build/publish step between editing a component and seeing it here.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "manhart-ui": resolve(import.meta.dirname, "../src/index.ts"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
