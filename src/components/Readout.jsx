import { useEffect, useRef } from "react";
import { scroll, msAt } from "../scroll";

// Live T+ ms / frame counter tied to scroll; written straight to the DOM.
const Readout = ({ className = "" }) => {
  const ms = useRef();
  const frame = useRef();
  useEffect(() => {
    let raf;
    const tick = () => {
      const t = msAt(scroll.progress);
      ms.current.textContent = t.toFixed(3).padStart(7, "0");
      frame.current.textContent = String(Math.round(t * 10)).padStart(5, "0");
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <p className={`tnum text-[12px] font-semibold uppercase tracking-[0.08em] text-ink ${className}`} aria-hidden="true">
      <span className="mr-1.5 inline-block size-2 rounded-full border border-ink bg-signal align-middle motion-safe:animate-pulse" />
      T+ <span ref={ms}>000.000</span> ms
      <span className="mx-3 text-ink-2">/</span>
      Frame <span ref={frame}>00000</span>
      <span className="mx-3 text-ink-2">/</span>
      10 000 fps
    </p>
  );
};
export default Readout;
