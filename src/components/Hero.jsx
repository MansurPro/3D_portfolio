import { useEffect, useRef } from "react";
import { profile } from "../constants";
import Corners from "./Corners";
import Readout from "./Readout";
import { Mail, Download, GitHub, LinkedIn } from "./Icons";

const Hero = () => {
  // the scroll cue leaves before the impact starts
  const cue = useRef();
  useEffect(() => {
    const on = () => cue.current && (cue.current.style.opacity = String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.25))));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
  <section id="top" data-run data-bay-window className="relative flex min-h-[100svh] flex-col">
    <Corners inset="inset-x-3 top-16 bottom-3 sm:inset-x-5 lg:left-[140px]" />
    <Readout className="absolute right-6 top-20 hidden sm:block lg:right-9" />

    {/* phones: the specimen sits behind the copy, so the floor fades up under it */}
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ground via-ground/90 to-transparent lg:hidden" />

    <div className="relative mt-auto w-full px-6 pb-14 sm:px-10 lg:pb-16 lg:pl-[176px]">
      <h1 className="display text-[clamp(3.1rem,8.2vw,6rem)] leading-[0.9]">
        Mansurbek
        <br />
        Satarov
      </h1>
      <p className="mt-6 max-w-[30ch] text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug text-balance">
        I break AI systems to learn how to make them safe, and I build the software that ships them.
      </p>
      <p className="mt-3 max-w-[60ch] text-[15px] text-ink-2">
        Ph.D. researcher in trustworthy AI at the University of Cincinnati. Before that, software engineer and team lead
        shipping ML systems to GPU servers.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${profile.email}`} className="btn-primary">
          <Mail /> Email me
        </a>
        <a href={profile.cv} download className="btn-secondary">
          <Download /> Download CV
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-icon" aria-label="GitHub">
          <GitHub />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-icon" aria-label="LinkedIn">
          <LinkedIn />
        </a>
      </div>
    </div>

    <a
      ref={cue}
      href="#research"
      className="absolute bottom-6 right-6 hidden items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] lg:flex lg:right-9"
    >
      Scroll to run the test
      <span className="relative block h-8 w-px overflow-hidden bg-ink/25">
        <span className="absolute inset-x-0 top-0 h-3 bg-ink motion-safe:animate-[drop_1.6s_cubic-bezier(.16,1,.3,1)_infinite]" />
      </span>
    </a>
  </section>
  );
};
export default Hero;
