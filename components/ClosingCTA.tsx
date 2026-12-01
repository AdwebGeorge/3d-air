import Image from "next/image";
import { site, unverified } from "@/lib/site";
import Confirm from "./Confirm";
import EstimateForm from "./EstimateForm";
import { PhoneIcon } from "./Icons";
import Reveal from "./Reveal";

/**
 * Closing band used at the bottom of every page. With `form` it also carries the
 * estimate form (id="estimate"); pages that already have a form pass `form={false}`.
 */
export default function ClosingCTA({ form = true, defaultService }: { form?: boolean; defaultService?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 lg:py-28" aria-labelledby="cta-title">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(70% 90% at 0% 100%, rgb(234 64 57 / 0.5), transparent 60%), radial-gradient(70% 90% at 100% 0%, rgb(2 110 183 / 0.55), transparent 60%)" }}
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 opacity-[0.12] lg:h-80 lg:w-80">
        <Image src="/brand/fan.png" alt="" fill sizes="320px" loading="lazy" className="spin-slow" />
      </div>

      <div className={`relative mx-auto grid max-w-7xl gap-12 px-4 lg:px-8 ${form ? "lg:grid-cols-[1.1fr_0.9fr] lg:items-center" : ""}`}>
        <Reveal>
          <p className="eyebrow text-amber">From heat to comfort</p>
          <h2 id="cta-title" className="display mt-3 text-[clamp(3.25rem,10vw,7.5rem)] text-white">
            Hot house? Call 3-D Air.
          </h2>
          <a href={site.phoneHref} className="display mt-6 inline-flex items-center gap-3 whitespace-nowrap text-[clamp(2.6rem,6.2vw,5rem)] text-ember hover:text-amber">
            <PhoneIcon className="h-[0.7em] w-[0.7em]" />
            {site.phone}
          </a>
          <p className="mt-5 text-lg text-paper">
            {unverified.hours.value}
            <Confirm item="hours" />
            <span className="mx-2 text-white/30">/</span>
            {site.address.street}, {site.address.city}
          </p>
          {!form && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn btn-heat">
                <PhoneIcon className="h-5 w-5" /> Call {site.phone}
              </a>
              <a href="#estimate" className="btn btn-line">
                Get a free estimate
              </a>
            </div>
          )}
        </Reveal>
        {form && (
          <Reveal delay={0.1}>
            <div id="estimate" className="scroll-mt-24">
              <EstimateForm defaultService={defaultService} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
