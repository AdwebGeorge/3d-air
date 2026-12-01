import { brands, site } from "@/lib/site";
import { PlaceholderTag } from "./Placeholder";
import Reveal from "./Reveal";

export default function BrandsFinancing() {
  return (
    <section className="bg-ink-950 py-20 lg:py-28" aria-labelledby="brands-title">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <h2 id="brands-title" className="eyebrow text-ember">
            Equipment we sell and stand behind
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-white/12 py-8 sm:grid-cols-3 lg:grid-cols-5">
            {brands.map((b) => (
              <li key={b.name}>
                <p className="display text-4xl text-chrome lg:text-5xl">{b.name}</p>
                {b.note && <p className="mt-1 text-sm uppercase tracking-[0.14em] text-mist">{b.note}</p>}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-16 grid gap-8 rounded-2xl border border-white/12 bg-ink-850 p-6 lg:mt-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-14 lg:p-12">
          <div>
            <p className="eyebrow text-ice">Financing</p>
            <h2 className="display mt-3 text-[clamp(2.75rem,7vw,5rem)] text-white">A new system without the one big check.</h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-paper">
              3-D Air offers financing through {site.financingPartner}, so a replacement can be spread over monthly payments instead of landing all at once. Apply before your free estimate
              or ask about it while we&rsquo;re there.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <a href="#apply" className="btn btn-heat w-full sm:w-auto">
              Apply
            </a>
            <p id="apply" className="flex items-center gap-2 text-sm text-mist">
              <PlaceholderTag /> Link to the {site.financingPartner} application
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
