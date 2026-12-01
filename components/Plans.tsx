import { site, unverified } from "@/lib/site";
import Confirm from "./Confirm";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const plans = [
  {
    name: "Silver",
    price: unverified.silverPrice.value,
    item: "silverPrice" as const,
    surface: "linear-gradient(155deg, #f1f2f4 0%, #c9ccd2 45%, #8f96a3 100%)",
  },
  {
    name: "Gold",
    price: unverified.goldPrice.value,
    item: "goldPrice" as const,
    surface: "linear-gradient(155deg, #fde27a 0%, #fdc70b 40%, #f1853d 100%)",
  },
];

/** Silver and Gold stay side by side at every width, prices always visible. */
export default function Plans() {
  return (
    <section id="plans" className="scroll-mt-10 bg-ink-950 py-20 lg:py-32" aria-labelledby="plans-title">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow text-ember">Maintenance plans</p>
            <h2 id="plans-title" className="display mt-3 text-[clamp(3rem,9vw,7rem)] text-white">
              Cheaper than a breakdown in August.
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-mist lg:justify-self-end">
            Two plans, priced by the year. A tune-up catches the small stuff while it&rsquo;s still small.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <TiltCard max={5} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-2xl p-4 text-ink-950 sm:p-8 lg:p-10" style={{ background: plan.surface }}>
                  <h3 className="display text-[clamp(2.75rem,10vw,6rem)]">{plan.name}</h3>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-1 sm:mt-8">
                    <span className="font-display text-[clamp(3.25rem,14vw,8.5rem)] font-black leading-[0.85] tracking-tight">{plan.price}</span>
                    <span className="font-display text-xl font-bold uppercase sm:text-3xl">/ yr</span>
                  </p>
                  <p className="mt-2">
                    <Confirm item={plan.item} className="!ml-0 !border-ink-950/70 !bg-ink-950 !text-sun" />
                  </p>
                  <div className="mt-5 border-t border-ink-950/25 pt-4 sm:mt-8 sm:pt-6">
                    <p className="text-base font-semibold leading-snug sm:text-xl">
                      {unverified.planDiscount.value}
                      <Confirm item="planDiscount" className="!border-ink-950/70 !bg-ink-950 !text-sun" />
                    </p>
                    <p className="mt-3 flex flex-col items-start gap-1.5 text-sm leading-snug text-ink-950/80 sm:text-base">
                      <span className="placeholder-tag !border-ink-950/60 !bg-ink-950 !text-ice">Placeholder</span>
                      What&rsquo;s included in {plan.name}: visits per year, what gets checked.
                    </p>
                  </div>
                  <a href={site.phoneHref} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-ink-950 px-3 text-center font-display text-lg font-extrabold uppercase tracking-wide text-white sm:mt-auto sm:self-start sm:px-6 sm:text-xl">
                    Call to join
                  </a>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
