import type { ReactNode } from "react";
import { services, type ReviewKey } from "@/lib/site";
import ClosingCTA from "./ClosingCTA";
import PageHero from "./PageHero";
import Placeholder from "./Placeholder";
import Reveal from "./Reveal";
import ReviewBlock from "./ReviewBlock";

/** Light page for Residential / Commercial / Industrial. Anything not yet known is a labeled placeholder. */
export default function SegmentTemplate({
  name,
  title,
  lead,
  tone,
  listTitle,
  showServices,
  placeholders,
  review,
}: {
  name: string;
  title: string;
  lead: ReactNode;
  tone: "heat" | "cool";
  listTitle: string;
  showServices: boolean;
  placeholders: string[];
  review: ReviewKey;
}) {
  return (
    <>
      <PageHero tone={tone} crumbs={[{ label: "Home", href: "/" }, { label: name }]} eyebrow={`${name} HVAC · Manvel, TX`} title={title} lead={lead} />

      <section className="bg-ink-950 py-16 lg:py-28" aria-labelledby="segment-list-title">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <h2 id="segment-list-title" className="display text-[clamp(2.75rem,7.5vw,5.5rem)] text-white">
              {listTitle}
            </h2>
          </Reveal>
          {showServices && (
            <ul className="mt-8 border-t border-white/12">
              {services.map((s, i) => (
                <li key={s.key} className="border-b border-white/12">
                  <Reveal delay={i * 0.04} className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-center">
                    <h3 className="display text-4xl text-white lg:text-5xl">{s.name}</h3>
                    <p className="text-lg text-mist">{s.short}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
          <div className={`mt-10 grid gap-4 ${placeholders.length > 1 ? "md:grid-cols-2" : ""}`}>
            {placeholders.map((label) => (
              <Placeholder key={label} label={label} className="min-h-48" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-16 lg:py-24" aria-label="Customer review">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <Reveal>
            <ReviewBlock review={review} size="feature" tone={tone === "heat" ? "heat" : "cool"} />
          </Reveal>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
