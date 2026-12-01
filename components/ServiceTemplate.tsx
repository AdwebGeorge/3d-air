import type { ReactNode } from "react";
import { type ReviewKey } from "@/lib/site";
import ClosingCTA from "./ClosingCTA";
import EstimateForm from "./EstimateForm";
import FAQ, { type FaqItem } from "./FAQ";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import ReviewBlock from "./ReviewBlock";

export type ServiceContent = {
  name: string;
  eyebrow: string;
  title: string;
  lead: ReactNode;
  symptomsTitle: string;
  symptoms: { name: string; detail: string }[];
  symptomsNote?: ReactNode;
  stepsTitle: string;
  steps: { title: string; body: ReactNode }[];
  review: ReviewKey;
  faqs: FaqItem[];
};

/**
 * The template every service page follows:
 * hero -> symptoms -> what a visit looks like -> a review -> FAQs,
 * with the estimate form pinned beside the content on desktop and below it on phones.
 */
export default function ServiceTemplate({ content }: { content: ServiceContent }) {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: content.name }]} eyebrow={content.eyebrow} title={content.title} lead={content.lead} />

      <div className="bg-ink-950">
        <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-16 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_25rem] lg:px-8 lg:py-24">
          <div className="min-w-0 space-y-20 lg:space-y-28">
            {/* Symptoms */}
            <section aria-labelledby="symptoms-title">
              <Reveal>
                <p className="eyebrow text-ember">Sound familiar?</p>
                <h2 id="symptoms-title" className="display mt-3 text-[clamp(2.75rem,7vw,5rem)] text-white">
                  {content.symptomsTitle}
                </h2>
              </Reveal>
              <ol className="mt-8 border-t border-white/12">
                {content.symptoms.map((s, i) => (
                  <li key={s.name} className="border-b border-white/12">
                    <Reveal delay={i * 0.06} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-baseline lg:py-8">
                      <span className="font-display text-2xl font-extrabold text-heat">0{i + 1}</span>
                      <h3 className="display text-[clamp(2.5rem,6vw,4rem)] text-white">{s.name}</h3>
                      <p className="text-lg leading-relaxed text-mist">{s.detail}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
              {content.symptomsNote && <p className="mt-6 text-lg text-paper">{content.symptomsNote}</p>}
            </section>

            {/* Visit, in three steps */}
            <section aria-labelledby="steps-title">
              <Reveal>
                <p className="eyebrow text-ember">What a visit looks like</p>
                <h2 id="steps-title" className="display mt-3 text-[clamp(2.75rem,7vw,5rem)] text-white">
                  {content.stepsTitle}
                </h2>
              </Reveal>
              <ol className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
                <span aria-hidden className="absolute left-0 right-0 top-9 hidden h-0.5 bg-gradient-to-r from-heat via-amber to-cool-bright md:block" />
                {content.steps.map((step, i) => (
                  <li key={step.title}>
                    <Reveal delay={i * 0.1} className="relative">
                      <span
                        className="relative grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-2 bg-ink-950 font-display text-4xl font-black text-white"
                        style={{ borderColor: ["#ed5e3c", "#f8ad30", "#46a1d7"][i] }}
                      >
                        {i + 1}
                      </span>
                      <h3 className="display mt-5 text-4xl text-white">{step.title}</h3>
                      <p className="mt-3 text-lg leading-relaxed text-mist">{step.body}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            {/* Review */}
            <Reveal>
              <ReviewBlock review={content.review} size="feature" className="border-l-4 border-heat pl-6 lg:pl-10" />
            </Reveal>

            {/* FAQs */}
            <section aria-labelledby="faq-title">
              <Reveal>
                <h2 id="faq-title" className="display text-[clamp(2.75rem,7vw,5rem)] text-white">
                  Questions people ask first.
                </h2>
              </Reveal>
              <div className="mt-8">
                <FAQ items={content.faqs} />
              </div>
            </section>
          </div>

          {/* Estimate form: sticky on desktop, last on mobile */}
          <aside id="estimate" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <EstimateForm compact defaultService={content.name} />
          </aside>
        </div>
      </div>

      <ClosingCTA form={false} />
    </>
  );
}
