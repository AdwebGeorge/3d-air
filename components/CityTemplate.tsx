import type { ReactNode } from "react";
import Link from "next/link";
import { services, site, type ReviewKey } from "@/lib/site";
import AreaMap from "./AreaMap";
import ClosingCTA from "./ClosingCTA";
import FAQ, { type FaqItem } from "./FAQ";
import { ArrowIcon, PinIcon } from "./Icons";
import PageHero from "./PageHero";
import { PlaceholderTag } from "./Placeholder";
import Reveal from "./Reveal";
import ReviewBlock from "./ReviewBlock";

export type CityContent = {
  city: string;
  state: string;
  service: string;
  lead: ReactNode;
  introTitle: string;
  intro: ReactNode[];
  /** How many neighbourhood slots to show. Names stay as placeholders until the owners supply them. */
  neighborhoodSlots: number;
  reviews: [ReviewKey, ReviewKey];
  faqs: FaqItem[];
};

/**
 * The template every city page follows:
 * hero -> local intro (with neighbourhood placeholders) -> reviews -> services -> FAQ -> map -> estimate.
 */
export default function CityTemplate({ content }: { content: CityContent }) {
  const place = `${content.city}, ${content.state}`;
  return (
    <>
      <PageHero
        tone="cool"
        crumbs={[{ label: "Home", href: "/" }, { label: content.service, href: "/services/ac-repair" }, { label: place }]}
        eyebrow={`${site.address.street} · ${place} ${site.address.zip}`}
        title={`${content.service} in ${place}`}
        lead={content.lead}
      />

      {/* Local intro */}
      <section className="bg-ink-950 py-16 lg:py-28" aria-labelledby="local-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
          <Reveal>
            <p className="eyebrow text-ember">Built for {content.city}</p>
            <h2 id="local-title" className="display mt-3 text-[clamp(2.75rem,7.5vw,5.5rem)] text-white">
              {content.introTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-xl leading-relaxed text-paper">
            {content.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="!mt-10 rounded-xl border border-dashed border-ice/40 p-5">
              <p className="flex flex-wrap items-center gap-2 text-base text-mist">
                <PlaceholderTag /> Neighborhoods we serve in {content.city}. Names to come from the owners.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {Array.from({ length: content.neighborhoodSlots }, (_, i) => (
                  <li key={i} className="rounded-md border border-dashed border-ice/50 px-3 py-2 font-mono text-sm uppercase tracking-wider text-ice">
                    [Neighborhood {i + 1}]
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-ink-900 py-16 lg:py-28" aria-label={`Reviews from ${content.city} customers`}>
        <div className="mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <ReviewBlock review={content.reviews[0]} size="feature" />
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-24">
            <ReviewBlock review={content.reviews[1]} size="feature" tone="cool" />
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ink-950 py-16 lg:py-28" aria-labelledby="city-services-title">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Reveal>
            <h2 id="city-services-title" className="display text-[clamp(2.75rem,7.5vw,5.5rem)] text-white">
              What we do in {content.city}.
            </h2>
          </Reveal>
          <ul className="mt-8 border-t border-white/12">
            {services.map((s, i) => (
              <li key={s.key} className="border-b border-white/12">
                <Reveal delay={i * 0.04} className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto] md:items-center">
                  <h3 className="display text-4xl text-white lg:text-5xl">{s.name}</h3>
                  <p className="text-lg text-mist">{s.short}</p>
                  {s.href ? (
                    <Link href={s.href} className="inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-wide text-ember hover:text-amber">
                      Details <ArrowIcon className="h-5 w-5" />
                    </Link>
                  ) : (
                    <span aria-hidden className="hidden md:block" />
                  )}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ + map */}
      <section className="bg-ink-900 py-16 lg:py-28" aria-labelledby="city-faq-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <Reveal>
              <h2 id="city-faq-title" className="display text-[clamp(2.75rem,7vw,5rem)] text-white">
                {content.city} questions.
              </h2>
            </Reveal>
            <div className="mt-8">
              <FAQ items={content.faqs} />
            </div>
          </div>
          <Reveal delay={0.08}>
            <AreaMap />
            <p className="mt-5 flex items-start gap-3 text-lg text-mist">
              <PinIcon className="mt-0.5 h-6 w-6 shrink-0 text-ember" />
              <span>
                {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}.{" "}
                <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="text-ice underline underline-offset-4 hover:text-white">
                  Get directions
                </a>
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <ClosingCTA defaultService={services[0].name} />
    </>
  );
}
