import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.scss"; // design tokens (compiled from source)
import "./colophon.css";
import { App } from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("colophon: #root not found");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
