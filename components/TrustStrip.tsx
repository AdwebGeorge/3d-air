import { site } from "@/lib/site";
import Confirm from "./Confirm";
import Stars from "./Stars";

export default function TrustStrip() {
  const cell = "flex min-h-28 flex-col justify-center gap-1 px-4 py-5 lg:px-8";
  return (
    <section aria-label="Why homeowners call 3-D Air" className="relative z-10 border-y border-white/10 bg-ink-900">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 max-lg:[&>*:nth-child(-n+2)]:border-b max-lg:[&>*:nth-child(odd)]:border-r lg:grid-cols-4 lg:divide-x">
        <div className={cell}>
          <p className="flex items-center gap-2">
            <span className="display text-4xl text-white">{site.rating}</span>
            <Stars rating={site.rating} className="h-4" />
          </p>
          <p className="text-sm text-mist">{site.reviewCount} Google reviews</p>
        </div>
        <div className={cell}>
          <p className="display text-2xl leading-none text-white sm:text-3xl">Licensed, bonded, insured</p>
          <p className="text-sm text-mist">
            TACL #<span className="font-mono">____</span>
            <Confirm item="license" />
          </p>
        </div>
        <div className={cell}>
          <p className="display text-2xl leading-none text-white sm:text-3xl">Free estimates</p>
          <p className="text-sm text-mist">Know the number before you decide.</p>
        </div>
        <div className={cell}>
          <p className="display text-2xl leading-none text-white sm:text-3xl">Financing available</p>
          <p className="text-sm text-mist">Through {site.financingPartner}.</p>
        </div>
      </div>
    </section>
  );
}
