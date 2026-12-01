import { site } from "@/lib/site";
import AreaMap from "./AreaMap";
import { PinIcon } from "./Icons";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function ServiceArea() {
  return (
    <section id="area" className="scroll-mt-10 bg-ink-900 py-20 lg:py-32" aria-labelledby="area-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:px-8">
        <Reveal>
          <p className="eyebrow text-ember">Service area</p>
          <h2 id="area-title" className="display mt-3 text-[clamp(2.75rem,6vw,5rem)] text-white">
            Based on Hwy 6. Out the door from there.
          </h2>
          <ul className="mt-8 divide-y divide-white/12 border-y border-white/12">
            {site.serviceArea.map((town, i) => (
              <li key={town} className="flex min-h-14 items-center justify-between gap-4 py-2">
                <span className="display text-3xl text-white">{town}</span>
                <span className="text-sm uppercase tracking-[0.14em] text-mist">{i === 0 ? "Home base" : "We come to you"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-3 text-lg text-mist">
            <PinIcon className="mt-0.5 h-6 w-6 shrink-0 text-ember" />
            <span>
              {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}.{" "}
              <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="text-ice underline underline-offset-4 hover:text-white">
                Get directions
              </a>
            </span>
          </p>
          <p className="mt-3 text-mist">
            Not sure if we come to you? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-ember underline underline-offset-4">
              {site.phone}
            </a>{" "}
            and ask.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <TiltCard max={4}>
            <AreaMap />
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
