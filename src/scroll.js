// Shared scroll state, written by one listener and read every frame by the
// 3D scene and the OSD/rail, so scrolling never re-renders React.
export const scroll = {
  y: 0,
  vh: 1,
  max: 1,
  progress: 0, // 0..1 over the whole page
  sections: {}, // id -> { top, height }
  pointer: { x: 0, y: 0 }, // -1..1
};

export const reducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Total length of the "test", in ms of slow-motion footage.
export const RUN_MS = 250;
export const msAt = (p) => p * RUN_MS;

const measure = () => {
  scroll.vh = window.innerHeight;
  scroll.max = Math.max(1, document.documentElement.scrollHeight - scroll.vh);
  for (const el of document.querySelectorAll("[data-run]")) {
    const r = el.getBoundingClientRect();
    scroll.sections[el.id] = { top: r.top + window.scrollY, height: r.height };
  }
  update();
  window.dispatchEvent(new Event("bay:measure"));
};

const update = () => {
  scroll.y = window.scrollY;
  scroll.progress = Math.min(1, scroll.y / scroll.max);
};

// progress of a section: 0 when its top reaches the viewport bottom... tuned per use
export const sectionSpan = (id) => scroll.sections[id] ?? { top: 0, height: 1 };

export const startScroll = () => {
  measure();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", measure);
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener(
    "pointermove",
    (e) => {
      scroll.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scroll.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );
};

// Damped spring with mass: the site's one motion law (VU-meter ballistics).
export const spring = (s, target, dt, k = 60, c = 11) => {
  const a = k * (target - s.x) - c * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
  return s.x;
};
