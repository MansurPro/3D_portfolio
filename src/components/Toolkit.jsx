import { toolkit, recognition } from "../constants";

const Toolkit = () => (
  <section id="toolkit" data-run className="relative z-10 bg-ground px-6 py-24 sm:px-10 lg:py-32 lg:pl-[176px] lg:pr-16">
    <div className="max-w-[1264px]">
      <h2 className="display text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95]">Toolkit</h2>
      <p className="mt-6 max-w-[60ch] text-[18px] leading-relaxed text-ink-2">The equipment on the bench, grouped by what it is for.</p>
      <dl className="mt-14 border-b border-ink">
        {toolkit.map((t) => (
          <div key={t.group} className="grid gap-x-10 gap-y-2 border-t border-ink py-6 md:grid-cols-[176px_minmax(0,1fr)]">
            <dt className="text-[15px] font-bold">{t.group}</dt>
            <dd className="flex flex-wrap gap-x-2 gap-y-1 text-[17px] leading-relaxed">
              {t.items.map((i, k) => (
                <span key={i} className="whitespace-nowrap">
                  {i}
                  {k < t.items.length - 1 && <span className="ml-2 text-ink-2" aria-hidden="true">/</span>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-24 text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold tracking-tight [font-stretch:118%]">Recognition</h3>
      <ul className="mt-8 grid gap-x-10 border-t border-ink md:grid-cols-2">
        {recognition.map((r) => (
          <li key={r} className="flex gap-3 border-b border-ink/25 py-4 text-[16px]">
            <span className="mt-[7px] size-2.5 shrink-0 bg-ink" aria-hidden="true" />
            {r}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
export default Toolkit;
