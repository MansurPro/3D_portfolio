import { useEffect, useRef, useState } from "react";
import { runs } from "../constants";
import { scroll, msAt, spring, reducedMotion } from "../scroll";

// The test log's ruler: one T+ axis for the whole page. The run being read is
// solid, every other run dashed; the yellow needle settles with mass.
const Rail = () => {
  const [marks, setMarks] = useState([]);
  const [current, setCurrent] = useState("top");
  const needle = useRef();

  useEffect(() => {
    const place = () =>
      setMarks(
        runs.map((r) => {
          const s = scroll.sections[r.id];
          const p = s ? Math.min(1, s.top / scroll.max) : 0;
          return { ...r, p };
        })
      );
    place();
    window.addEventListener("bay:measure", place);

    let raf;
    const st = { x: 0, v: 0 };
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const p = reducedMotion ? scroll.progress : spring(st, scroll.progress, dt, 90, 14);
      if (needle.current) needle.current.style.top = `${p * 100}%`;
      let cur = runs[0].id;
      for (const r of runs) {
        const s = scroll.sections[r.id];
        if (s && s.top <= scroll.y + scroll.vh * 0.4) cur = r.id;
      }
      setCurrent((c) => (c === cur ? c : cur));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("bay:measure", place);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="fixed bottom-10 left-0 top-24 z-20 hidden w-[128px] lg:block">
      <div className="absolute inset-y-0 left-10 w-px bg-ink" />
      {Array.from({ length: 51 }, (_, i) => (
        <span
          key={i}
          className={`absolute left-10 h-px bg-ink ${i % 10 === 0 ? "w-3" : "w-1.5"}`}
          style={{ top: `${i * 2}%` }}
          aria-hidden="true"
        />
      ))}
      {marks.map((m) => {
        const on = current === m.id;
        return (
          <a
            key={m.id}
            href={`#${m.id}`}
            aria-current={on ? "location" : undefined}
            className="group absolute left-[34px] flex -translate-y-1/2 items-center gap-2.5"
            style={{ top: `${m.p * 100}%` }}
          >
            <span
              className={`size-[13px] border border-ink transition-colors ${
                on ? "bg-ink" : "border-dashed bg-ground group-hover:bg-signal"
              }`}
            />
            <span className={`text-[12px] leading-none ${on ? "font-bold" : "font-medium text-ink-2"}`}>
              {m.label}
              <span className="tnum mt-1 block text-[10.5px] font-medium text-ink-2">T+{msAt(m.p).toFixed(0)}</span>
            </span>
          </a>
        );
      })}
      <span
        ref={needle}
        className="absolute left-[22px] -translate-y-1/2"
        aria-hidden="true"
      >
        <svg viewBox="0 0 12 12" className="size-3"><path d="M0 0 12 6 0 12z" fill="var(--color-signal)" stroke="var(--color-ink)" strokeWidth="1.2" /></svg>
      </span>
    </nav>
  );
};
export default Rail;
