import Link from "next/link";
import { ArrowIcon } from "./Icons";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

/* Line drawings, one per kind of building. Deliberately different shapes and scales. */
const HouseLines = () => (
  <svg viewBox="0 0 400 260" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="h-full w-full" preserveAspectRatio="xMaxYMin meet" aria-hidden>
    <path d="M40 150 200 40l160 110" />
    <path d="M70 132v100h260V132" />
    <path d="M170 232v-62h60v62M100 160h44v40h-44zM256 160h44v40h-44z" />
    <path d="M286 100V62h26v58" />
    <rect x="336" y="196" width="48" height="36" rx="3" />
    <path d="M344 206h32M344 214h32M344 222h32" strokeWidth="2" />
  </svg>
);
const StorefrontLines = () => (
  <svg viewBox="0 0 400 200" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="h-full w-full" preserveAspectRatio="xMaxYMin meet" aria-hidden>
    <path d="M30 70h340v112H30z" />
    <path d="M30 96h340M60 182v-62h90v62M180 120h160v40H180z" />
    <rect x="70" y="40" width="70" height="30" rx="3" />
    <rect x="170" y="40" width="70" height="30" rx="3" />
    <rect x="270" y="46" width="52" height="24" rx="3" />
    <circle cx="105" cy="55" r="9" />
    <circle cx="205" cy="55" r="9" />
  </svg>
);
const PlantLines = () => (
  <svg viewBox="0 0 400 200" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="h-full w-full" preserveAspectRatio="xMaxYMin meet" aria-hidden>
    <path d="M20 182V92l70 34V92l70 34V92l70 34V60h140v122z" />
    <path d="M262 60V26h26v34M316 60V14h26v46" />
    <circle cx="300" cy="126" r="34" />
    <path d="M300 126c-6-18 4-30 14-30-2 12 0 22-14 30ZM300 126c18 4 24 18 20 28-10-8-20-10-20-28ZM300 126c-12 14-28 12-34 4 12-4 20-12 34-4Z" strokeWidth="2.5" />
  </svg>
);

export default function Paths() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 lg:py-32" aria-labelledby="paths-title">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <p className="eyebrow text-ember">Who we work for</p>
          <h2 id="paths-title" className="display mt-3 max-w-4xl text-[clamp(3rem,9vw,7rem)] text-white">
            A house, a storefront or a whole plant.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {/* Residential: the big one */}
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <TiltCard className="h-full">
              <Link
                href="/residential"
                className="group flex h-full min-h-[30rem] flex-col justify-between gap-6 overflow-hidden rounded-2xl p-6 [transform-style:preserve-3d] lg:min-h-[42rem] lg:p-10"
                style={{ background: "linear-gradient(150deg, #ea4039 0%, #ed5e3c 38%, #f8ad30 100%)" }}
              >
                <div className="flex items-start justify-between gap-6 [transform:translateZ(50px)]">
                  <span className="font-display text-xl font-extrabold uppercase tracking-[0.2em] text-ink-950/70">01</span>
                  <div className="h-40 w-[72%] text-ink-950/85 sm:h-56 lg:h-72">
                    <HouseLines />
                  </div>
                </div>
                <div className="[transform:translateZ(30px)]">
                  <h3 className="display text-[clamp(3.5rem,11vw,7.5rem)] text-ink-950">Residential</h3>
                  <p className="mt-3 max-w-md text-lg font-medium leading-snug text-ink-950/85">
                    The system your family lives with. Repair, replacement, maintenance, mini-splits and cleaner air.
                  </p>
                  <span className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-lg bg-ink-950 px-5 font-display text-xl font-extrabold uppercase tracking-wide text-white transition-transform duration-500 ease-air group-hover:translate-x-1">
                    Home comfort <ArrowIcon className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>

          {/* Commercial */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <TiltCard className="h-full">
              <Link
                href="/commercial"
                className="group flex h-full min-h-[20rem] flex-col justify-between gap-4 overflow-hidden rounded-2xl p-6 [transform-style:preserve-3d] lg:p-8"
                style={{ background: "linear-gradient(200deg, #46a1d7 0%, #026eb7 55%, #0c5baa 100%)" }}
              >
                <div className="flex items-start justify-between gap-6 [transform:translateZ(40px)]">
                  <span className="font-display text-xl font-extrabold uppercase tracking-[0.2em] text-white/75">02</span>
                  <div className="h-24 w-[52%] text-white/85 lg:h-28">
                    <StorefrontLines />
                  </div>
                </div>
                <div className="[transform:translateZ(24px)]">
                  <h3 className="display text-6xl text-white lg:text-7xl">Commercial</h3>
                  <p className="mt-2 max-w-sm text-lg leading-snug text-white">Keep the doors open and the customers comfortable.</p>
                  <span className="mt-3 inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-wide text-white transition-transform duration-500 ease-air group-hover:translate-x-1">
                    For your business <ArrowIcon className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>

          {/* Industrial */}
          <Reveal delay={0.16} className="lg:col-span-5">
            <TiltCard className="h-full">
              <Link
                href="/industrial"
                className="group flex h-full min-h-[20rem] flex-col justify-between gap-4 overflow-hidden rounded-2xl p-6 [transform-style:preserve-3d] lg:p-8"
                style={{ background: "linear-gradient(160deg, #f1f2f4 0%, #d7d8da 40%, #9aa1ae 100%)" }}
              >
                <div className="flex items-start justify-between gap-6 [transform:translateZ(40px)]">
                  <span className="font-display text-xl font-extrabold uppercase tracking-[0.2em] text-ink-950/65">03</span>
                  <div className="h-24 w-[52%] text-ink-950/80 lg:h-28">
                    <PlantLines />
                  </div>
                </div>
                <div className="[transform:translateZ(24px)]">
                  <h3 className="display text-6xl text-ink-950 lg:text-7xl">Industrial</h3>
                  <p className="mt-2 max-w-sm text-lg font-medium leading-snug text-ink-950/85">Bigger buildings and bigger equipment, with the same straight answers.</p>
                  <span className="mt-3 inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-wide text-ink-950 transition-transform duration-500 ease-air group-hover:translate-x-1">
                    For your facility <ArrowIcon className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
