"use client";

// manhart-ui < 0.63 has no "use client" banner, so Server Components
// (the root layout) import kit components through this client boundary.
export { Toaster } from "manhart-ui";
