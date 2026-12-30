import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/reveal.ts", "src/glitch.ts"],
  format: ["esm"],
  dts: true,
  // clean:false so we don't wipe dist/tokens.css (built separately by sass).
  clean: false,
  // React is a peer dependency — never bundle it.
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Every export is a client component (state, effects, portals, context), so
  // mark the bundle: Next.js App Router Server Components can then import from
  // "manhart-ui" without crashing on createContext at module load.
  banner: { js: '"use client";' },
  // Emits dist/index.js, dist/index.d.ts, and dist/index.css (bundled component
  // styles). dist/ is committed so git-install consumers need no build.
  outDir: "dist",
});
