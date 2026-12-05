import { research } from "../constants";
import Corners from "./Corners";

// The column is opaque; on phones the window between intro and list is the one
// transparent gap, on desktop the whole right column is.
const pad = "px-6 sm:px-10 lg:pl-[176px] lg:pr-16";

const Research = () => (
  <section id="research" data-run className="relative overflow-hidden lg:grid lg:grid-cols-12">
    <div className="relative z-10 lg:col-span-7 lg:bg-ground">
      <div className={`bg-ground pt-24 lg:pt-36 ${pad}`}>
        <h2 className="display text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95]">What I test</h2>
        <p className="mt-6 max-w-[62ch] pb-14 text-[18px] leading-relaxed text-ink-2 lg:pb-16">
          My Ph.D. work is trustworthy AI: finding where models and agents break under pressure, from adversarial users,
          poisoned data and leaky training, and building the evaluations that catch it before deployment.
        </p>
      </div>

      <div id="bay-research" data-run data-bay-window className="relative h-[46svh] border-y border-ink lg:hidden">
        <Corners inset="inset-4" />
        <p className="absolute left-10 top-8 bg-ground px-2 py-1 text-[12px] font-semibold uppercase tracking-[0.08em]">Specimen under adversarial load</p>
      </div>

      <div className={`bg-ground pb-24 pt-14 lg:pb-36 lg:pt-0 ${pad}`}>
        <ol className="border-b border-ink">
          {research.map((r) => (
            <li key={r.area} className="group flex items-start gap-4 border-t border-ink py-8">
              <span className="mt-2 size-3 shrink-0 border border-ink transition-colors duration-300 group-hover:bg-signal" aria-hidden="true" />
              <div>
                <h3 className="text-[clamp(1.35rem,2.2vw,1.75rem)] font-extrabold leading-tight tracking-tight [font-stretch:115%]">{r.area}</h3>
                <p className="mt-2 max-w-[56ch] text-[17px] leading-relaxed">{r.question}</p>
                <p className="mt-3 text-[14px] font-medium text-ink-2">{r.methods.join("  /  ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>

    {/* desktop: the right column is a window onto the bay */}
    <div className="relative hidden lg:col-span-5 lg:block">
      <div data-bay-window className="sticky top-14 h-[calc(100svh-3.5rem)]">
        <Corners inset="inset-6" />
        <p className="absolute left-12 top-10 bg-ground px-2 py-1 text-[12px] font-semibold uppercase tracking-[0.08em]">Specimen under adversarial load</p>
      </div>
    </div>
  </section>
);
export default Research;
