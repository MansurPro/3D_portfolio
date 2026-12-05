import { log, education } from "../constants";

const Row = ({ when, live, title, sub, note }) => (
  <li className="grid gap-x-10 gap-y-2 border-t border-ink py-7 md:grid-cols-[176px_minmax(0,1fr)_minmax(0,1.15fr)]">
    <p className="tnum flex items-center gap-2.5 text-[14px] font-semibold">
      <span className={`size-2.5 shrink-0 border border-ink ${live ? "bg-signal" : "border-dashed"}`} aria-hidden="true" />
      {when}
      {live && <span className="sr-only">(current)</span>}
    </p>
    <div>
      <h3 className="text-[19px] font-bold leading-snug">{title}</h3>
      <p className="mt-1 text-[15px] text-ink-2">{sub}</p>
    </div>
    <p className="max-w-[62ch] text-[15.5px] leading-relaxed">{note}</p>
  </li>
);

const Log = () => (
  <section id="log" data-run className="relative z-10 bg-ground px-6 py-24 sm:px-10 lg:py-36 lg:pl-[176px] lg:pr-16">
    <div className="max-w-[1264px]">
      <h2 className="display text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95]">Test log</h2>
      <p className="mt-6 max-w-[60ch] text-[18px] leading-relaxed text-ink-2">
        Research and industry, newest first. A yellow mark means the run is still going.
      </p>
      <ol className="mt-14 border-b border-ink">
        {log.map((e) => (
          <Row key={e.role + e.from} when={`${e.from} – ${e.to}`} live={e.to === "Present"} title={e.role} sub={e.org} note={e.note} />
        ))}
      </ol>

      <h3 className="mt-24 text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold tracking-tight [font-stretch:118%]">Education</h3>
      <ol className="mt-8 border-b border-ink">
        {education.map((e) => (
          <Row key={e.school} when={e.years} live={e.years.includes("now")} title={e.degree} sub={e.school} note={e.note} />
        ))}
      </ol>
    </div>
  </section>
);
export default Log;
