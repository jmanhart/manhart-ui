"use client";

// src/glitch.ts
var between = (low, high) => low + Math.random() * (high - low);
var isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
var FULL = { top: 0, bottom: 100 };
function viewOf(element) {
  const { top, bottom, height } = element.getBoundingClientRect();
  const from = Math.max(0, -top);
  const to = height - Math.max(0, bottom - innerHeight);
  if (from >= to) return FULL;
  return { top: from / height * 100, bottom: to / height * 100 };
}
function tear(view) {
  const count = 7;
  const at = (part) => view.top + part * (view.bottom - view.top);
  const cuts = [at(-0.2)];
  for (let i = 1; i <= count; i++) cuts.push(at((i + between(-0.35, 0.35)) / (count + 1)));
  cuts.push(at(1.2));
  const slices = (first) => {
    const corners = [];
    for (let i = first; i < cuts.length - 1; i += 2) {
      const [top, bottom] = [`${cuts[i].toFixed(2)}%`, `${cuts[i + 1].toFixed(2)}%`];
      corners.push(`-50% ${top}`, `150% ${top}`, `150% ${bottom}`, `-50% ${bottom}`);
    }
    return `polygon(${corners.join(",")})`;
  };
  return { odd: slices(0), even: slices(1) };
}
function slit(view, part, side = "0") {
  const middle = (view.top + view.bottom) / 2;
  const half = (view.bottom - view.top) * part / 2;
  return `inset(${(middle - half).toFixed(2)}% ${side} ${(100 - middle - half).toFixed(2)}%)`;
}
var GHOST = "drop-shadow(-3px 0 var(--glitch-ghost))";
var ALARM = "drop-shadow(5px 0 var(--glitch-alarm))";
var ALARM_FLASH = "color-mix(in srgb, var(--glitch-alarm) 25%, var(--surface000))";
var WHITE_HOT = "invert(1) hue-rotate(180deg)";
function shifter() {
  const side = Math.random() < 0.5 ? -1 : 1;
  return (px) => `${(px * side * between(0.7, 1.3)).toFixed(1)}px 0`;
}
var LEVELS = {
  // Like the one NVG gives headings and buttons every so often.
  1: {
    duration: 220,
    frames: (_, shift) => [
      { translate: shift(1.5), filter: GHOST },
      { offset: 0.2, translate: shift(-0.9), filter: GHOST },
      { offset: 0.42 },
      { offset: 0.8, opacity: 0.8 },
      {}
    ]
  },
  2: {
    duration: 360,
    frames: ({ odd, even }, shift) => [
      { clipPath: odd, translate: shift(7) },
      { offset: 0.13, clipPath: even, translate: shift(-5) },
      { offset: 0.26, clipPath: odd, translate: shift(-9), opacity: 0.8 },
      { offset: 0.4, translate: shift(3), filter: GHOST },
      { offset: 0.54, opacity: 0.55 },
      { offset: 0.68 },
      { offset: 0.82, opacity: 0.8 },
      {}
    ]
  },
  3: {
    duration: 480,
    frames: ({ odd, even }, shift) => [
      { clipPath: odd, translate: shift(18), filter: ALARM },
      { offset: 0.1, clipPath: even, translate: shift(-14), filter: ALARM },
      { offset: 0.2, opacity: 0 },
      { offset: 0.33, clipPath: even, translate: shift(10) },
      { offset: 0.43, clipPath: odd, translate: shift(-22), filter: ALARM },
      { offset: 0.54, translate: shift(4), filter: ALARM, backgroundColor: ALARM_FLASH },
      { offset: 0.7, opacity: 0.6 },
      { offset: 0.85 },
      {}
    ]
  },
  // A bright slit opens, then the picture catches, drops out, slips and holds.
  4: {
    duration: 1700,
    frames: ({ odd, even }, shift, view) => [
      { opacity: 0 },
      { offset: 0.1, clipPath: slit(view, 4e-3, "38%"), filter: WHITE_HOT },
      { offset: 0.13, clipPath: slit(view, 4e-3), filter: WHITE_HOT },
      { offset: 0.18, clipPath: slit(view, 0.05), filter: WHITE_HOT, opacity: 0.8 },
      { offset: 0.21, opacity: 0 },
      { offset: 0.29, clipPath: odd, translate: shift(40), opacity: 0.45 },
      { offset: 0.33, clipPath: even, translate: shift(-28), opacity: 0.35 },
      { offset: 0.37, opacity: 0.05 },
      { offset: 0.45, translate: "0 5%", opacity: 0.4 },
      { offset: 0.49, translate: "0 -3%", opacity: 0.5 },
      { offset: 0.53, clipPath: even, translate: shift(22), opacity: 0.6 },
      { offset: 0.57, opacity: 0.15 },
      { offset: 0.65, opacity: 0.7 },
      { offset: 0.73, clipPath: odd, translate: shift(-14), opacity: 0.85 },
      { offset: 0.76, clipPath: even, translate: shift(9), opacity: 0.85 },
      { offset: 0.79 },
      { offset: 0.86, translate: shift(3), opacity: 0.75 },
      { offset: 0.89, translate: shift(-2) },
      { offset: 0.92 },
      {}
    ]
  }
};
function toKeyframes(frames, rest) {
  const { backgroundColor, ...always } = rest;
  const paints = frames.some((frame) => frame.backgroundColor);
  return frames.map(({ filter, opacity = 1, ...frame }) => ({
    ...always,
    ...paints && { backgroundColor },
    ...frame,
    filter: [rest.filter, filter].filter((part) => part && part !== "none").join(" ") || "none",
    opacity: rest.opacity * opacity,
    easing: "steps(1)"
  }));
}
var NAME = "mui-glitch-";
var LONGEST_STILL = 480;
function glitch(element, level, options = {}) {
  const playing = element.getAnimations().filter(({ id: id2 }) => id2.startsWith(NAME));
  if (playing.some(({ id: id2 }) => Number(id2.slice(NAME.length)) >= level)) return null;
  for (const animation of playing) animation.cancel();
  const { frames, duration: usual } = LEVELS[level];
  const { duration = usual } = options;
  const id = NAME + level;
  const { clipPath, translate, filter, opacity, backgroundColor } = getComputedStyle(element);
  if (isStill()) {
    const own = filter === "none" ? "" : `${filter} `;
    return element.animate(
      [{ filter: `${own}brightness(${1 + level * 0.25})` }, { filter: `${own}brightness(1)` }],
      { id, duration: Math.min(duration, LONGEST_STILL), easing: "ease-out" }
    );
  }
  const view = viewOf(element);
  const rest = { clipPath, translate, filter, opacity: Number(opacity), backgroundColor };
  return element.animate(toKeyframes(frames(tear(view), shifter(), view), rest), { id, duration });
}
var BACKDROP = "--glitch-backdrop";
var PICTURE = { clipPath: "none", translate: "none", filter: "none", opacity: 1, backgroundColor: "transparent" };
var PAGE = {
  // The old screen tears into the new one, drops out, and the new one comes up
  // from a slit. No part of the screen goes dark and back more than twice, since
  // from a dark theme to a light one that's a flash.
  full: {
    duration: 800,
    frames: ({ odd, even }, shift) => ({
      before: [
        { translate: shift(14) },
        { offset: 0.08, translate: shift(-24), filter: "contrast(1.4)" },
        { offset: 0.22, translate: shift(12) },
        { offset: 0.32, opacity: 0 },
        { opacity: 0 }
      ],
      after: [
        { opacity: 0 },
        { offset: 0.14, clipPath: odd, translate: shift(36) },
        { offset: 0.22, clipPath: even, translate: shift(-30) },
        { offset: 0.32, opacity: 0 },
        { offset: 0.4, clipPath: slit(FULL, 6e-3), filter: WHITE_HOT },
        { offset: 0.47, clipPath: slit(FULL, 0.06), filter: WHITE_HOT },
        { offset: 0.53, clipPath: odd, translate: shift(26) },
        { offset: 0.61, translate: "0 2%", opacity: 0.8 },
        { offset: 0.69, translate: shift(-14), filter: "contrast(1.4)" },
        { offset: 0.78, translate: shift(5) },
        { offset: 0.88 },
        {}
      ]
    })
  },
  // The old screen slips, the new one tears through it once, and it settles. Every
  // part changes once and never goes back, so there's no flash at all.
  lite: {
    duration: 360,
    frames: ({ odd }, shift) => ({
      before: [
        { translate: shift(8) },
        { offset: 0.22, translate: shift(-6) },
        { offset: 0.52, opacity: 0 },
        { opacity: 0 }
      ],
      after: [
        { opacity: 0 },
        { offset: 0.22, clipPath: odd, translate: shift(20) },
        { offset: 0.52, translate: shift(-9) },
        { offset: 0.7, translate: shift(3) },
        { offset: 0.86 },
        {}
      ]
    })
  }
};
var page = null;
async function glitchPage(update = () => {
}, options = {}) {
  if (page) {
    await page.updateCallbackDone;
    update();
    return;
  }
  if (isStill() || !document.startViewTransition) {
    update();
    return;
  }
  const root = document.documentElement;
  root.setAttribute("data-glitch-page", "");
  const transition = document.startViewTransition(() => {
    update();
    skipPowerOn();
    root.style.setProperty(BACKDROP, getComputedStyle(document.body).getPropertyValue("--surface000"));
  });
  page = transition;
  const playing = [];
  try {
    const canPlay = await transition.ready.then(
      () => true,
      () => false
    );
    if (canPlay) {
      const { frames: pageFrames, duration: usual } = PAGE[options.strength ?? "full"];
      const { duration = usual } = options;
      const { before, after } = pageFrames(tear(FULL), shifter());
      const play = (frames, pseudoElement) => playing.push(root.animate(toKeyframes(frames, PICTURE), { duration, fill: "both", pseudoElement }));
      play(before, "::view-transition-old(root)");
      play(after, "::view-transition-new(root)");
    }
    await transition.finished;
  } finally {
    page = null;
    for (const animation of playing) animation.cancel();
    root.removeAttribute("data-glitch-page");
    root.style.removeProperty(BACKDROP);
  }
}
function skipPowerOn() {
  for (const animation of document.getAnimations()) {
    if (animation instanceof CSSAnimation && animation.animationName === "nvg-power-on") animation.finish();
  }
}

export {
  glitch,
  glitchPage
};
