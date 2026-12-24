"use client";

// src/reveal.ts
var SELECTOR = '[data-enter="view"]:not([data-entered])';
function revealOnScroll(root = document, { rootMargin = "0px 0px -10% 0px", threshold = 0.1 } = {}) {
  const items = Array.from(root.querySelectorAll(SELECTOR));
  if (typeof IntersectionObserver === "undefined") {
    items.forEach((el) => el.setAttribute("data-entered", ""));
    return () => {
    };
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-entered", "");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin, threshold }
  );
  items.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

export {
  revealOnScroll
};
