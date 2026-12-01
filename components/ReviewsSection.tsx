import { site, team } from "@/lib/site";
import Confirm from "./Confirm";
import Placeholder from "./Placeholder";
import Reveal from "./Reveal";
import ReviewBlock from "./ReviewBlock";
import Stars from "./Stars";

/** The four real quotes in an editorial layout, then the people customers name in reviews. */
export default function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-10 relative overflow-hidden bg-ink-900 py-20 lg:py-32" aria-labelledby="reviews-title">
      <div aria-hidden className="pointer-events-none absolute -right-[6vw] -top-[5vw] select-none font-display text-[42vw] font-black leading-none text-white/[0.035] lg:text-[30vw]">
        4.9
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-ember">What Manvel says</p>
            <h2 id="reviews-title" className="sr-only">
              Customer reviews
            </h2>
          </div>
          <p className="flex items-center gap-3 text-mist">
            <Stars rating={site.rating} className="h-5" />
            <span>
              <strong className="text-white">{site.rating}</strong> from {site.reviewCount} Google reviews
            </span>
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <ReviewBlock review="trish" size="poster" />
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-14 border-t border-white/12 pt-14 lg:mt-24 lg:grid-cols-12 lg:pt-20">
          <Reveal className="lg:col-span-7">
            <ReviewBlock review="donald" size="feature" tone="cool" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-28">
            <ReviewBlock review="shannon" size="feature" />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-4">
            <ReviewBlock review="kevin" size="feature" tone="cool" />
          </Reveal>
        </div>

        {/* People */}
        <div className="mt-20 lg:mt-32">
          <Reveal>
            <h3 className="display max-w-3xl text-[clamp(2.6rem,7vw,5rem)] text-white">People you&rsquo;ll actually talk to.</h3>
            <p className="mt-4 max-w-2xl text-lg text-mist">Customers mention these four by name in their reviews. Real photos go here, not stock technicians.</p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {team.map((person, i) => (
              <li key={person.name}>
                <Reveal delay={i * 0.06}>
                  <Placeholder label={person.photo} className="aspect-[4/5]" />
                  <p className="display mt-4 text-4xl text-white">{person.name}</p>
                  <p className="mt-1 text-mist">
                    {person.role ?? (
                      <>
                        Role
                        <Confirm item="roles" />
                      </>
                    )}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
