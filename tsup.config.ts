import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  // clean:false so we don't wipe dist/tokens.css (built separately by sass).
  clean: false,
  // React is a peer dependency — never bundle it.
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Emits dist/index.js, dist/index.d.ts, and dist/index.css (bundled component
  // styles). dist/ is committed so git-install consumers need no build.
  outDir: "dist",
});
