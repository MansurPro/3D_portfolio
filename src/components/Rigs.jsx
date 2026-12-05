import { rigs } from "../constants";
import { Arrow, Plus, GitHub } from "./Icons";
import { profile } from "../constants";

const Rigs = () => (
  <section id="rigs" data-run className="relative z-10 bg-ground-2 px-6 py-24 sm:px-10 lg:py-36 lg:pl-[176px] lg:pr-16">
    <div className="max-w-[1264px]">
      <h2 className="display text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95]">Rigs I built</h2>
      <p className="mt-6 max-w-[60ch] text-[18px] leading-relaxed text-ink-2">
        Systems I designed, built and shipped, from a container runtime in Rust to multi-agent research pipelines. Open a
        placard for its run sheet.
      </p>

      <ul className="mt-14 border-b border-ink">
        {rigs.map((r) => (
          <li key={r.name} className="border-t border-ink">
            <details className="group">
              <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 px-1 py-6 transition-colors duration-200 hover:bg-ground marker:hidden group-open:bg-signal md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_88px_auto] [&::-webkit-details-marker]:hidden">
                <h3 className="text-[clamp(1.25rem,2vw,1.6rem)] font-extrabold leading-tight tracking-tight [font-stretch:115%]">
                  {r.name}
                </h3>
                <span className="col-start-2 row-start-1 flex size-9 items-center justify-center border border-ink md:col-start-4">
                  <Plus className="size-4" />
                </span>
                <p className="text-[15.5px] text-ink-2 group-open:text-ink md:col-start-2 md:row-start-1">{r.summary}</p>
                <p className="tnum hidden text-[14px] font-semibold md:col-start-3 md:row-start-1 md:block">{r.year}</p>
              </summary>
              <div className="grid gap-8 border-t border-ink/20 px-1 pb-10 pt-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_88px_auto] md:gap-x-6">
                <dl className="text-[14px]">
                  <dt className="font-semibold">Stack</dt>
                  <dd className="mt-1 text-ink-2">{r.stack.join(" / ")}</dd>
                </dl>
                <div>
                  <p className="max-w-[60ch] text-[16px] leading-relaxed">{r.detail}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={r.repo} target="_blank" rel="noreferrer" className="btn-secondary h-10 text-[14px]">
                      <GitHub className="size-4" /> Repository
                    </a>
                    {r.live && (
                      <a href={r.live} target="_blank" rel="noreferrer" className="btn-secondary h-10 text-[14px]">
                        <Arrow className="size-4" /> Live demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[15px] text-ink-2">
        More on{" "}
        <a href={profile.github} target="_blank" rel="noreferrer" className="link-rule font-semibold text-ink">
          GitHub
        </a>
        , including Databricks, AWS and computer-vision work.
      </p>
    </div>
  </section>
);
export default Rigs;
