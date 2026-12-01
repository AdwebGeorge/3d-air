import type { Metadata } from "next";
import { pitch } from "@/lib/pitch";

export const metadata: Metadata = {
  title: "Before / After (pitch only)",
  robots: { index: false, follow: false },
};

/** A Google-style result card. Plain colours on white so it reads as a search result at a glance. */
function SearchResult({ title, url, description, missing }: { title: string; url: string; description?: string; missing?: string }) {
  return (
    <div className="rounded-xl bg-white p-5 text-left shadow-[0_30px_70px_-35px_rgb(0_0_0/0.9)] sm:p-7" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f1f3f4] text-xs font-bold text-[#5f6368]">3D</span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-sm text-[#202124]">{url.replace("https://", "")}</span>
          <span className="block truncate text-xs text-[#4d5156]">{url}</span>
        </span>
      </div>
      <p className="mt-3 text-[1.3rem] leading-snug text-[#1a0dab]">{title}</p>
      {description ? (
        <p className="mt-1.5 text-sm leading-relaxed text-[#4d5156]">{description}</p>
      ) : (
        <p className="mt-1.5 text-sm italic leading-relaxed text-[#80868b]">{missing}</p>
      )}
    </div>
  );
}

function Score({ label, value }: { label: string; value: number | null }) {
  const tone = value === null ? "text-mist" : value >= 90 ? "text-[#3ddc84]" : value >= 50 ? "text-amber" : "text-heat-deep";
  return (
    <div>
      <p className={`font-display text-[clamp(4.5rem,16vw,9rem)] font-black leading-none ${tone}`}>{value ?? "–"}</p>
      <p className="mt-1 text-sm uppercase tracking-[0.14em] text-mist">{label}</p>
    </div>
  );
}

export default function Page() {
  return (
    <div className="bg-ink-950 pt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
        <p className="flex items-center gap-3">
          <span className="placeholder-tag">Pitch only</span>
          <span className="text-sm text-mist">Not part of the public site. Old-site details read from 3-dair.com on {pitch.checkedOn}.</span>
        </p>
        <h1 className="display mt-5 text-[clamp(3.5rem,13vw,10rem)] text-white">
          Before <span className="text-heat">/</span> After
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-paper">
          What someone in Manvel sees when they search for AC repair today, and what they would see after the rebuild.
        </p>

        {/* Search results side by side */}
        <section aria-labelledby="serp-title" className="mt-12 lg:mt-16">
          <h2 id="serp-title" className="eyebrow text-ember">
            The Google result
          </h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-2xl border border-heat-deep/50 bg-heat-deep/10 p-4 sm:p-6">
              <p className="display mb-4 text-4xl text-heat">Today</p>
              <SearchResult title={pitch.before.title} url={pitch.before.url} missing="No description set. Google fills this line with whatever text it finds on the page." />
            </div>
            <div className="rounded-2xl border border-cool-bright/50 bg-cool/15 p-4 sm:p-6">
              <p className="display mb-4 text-4xl text-cool-bright">After the rebuild</p>
              <SearchResult title={pitch.after.title} url={pitch.after.url} description={pitch.after.description} />
            </div>
          </div>
        </section>

        {/* Speed */}
        <section aria-labelledby="speed-title" className="mt-16 lg:mt-24">
          <h2 id="speed-title" className="eyebrow text-ember">
            Speed on a phone
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-6 rounded-2xl border border-white/12 bg-ink-850 p-6 lg:p-10">
            <Score label="Today: 3-dair.com" value={pitch.lighthouse.before} />
            <Score label="This mockup" value={pitch.lighthouse.after} />
            <p className="col-span-2 max-w-3xl text-mist">
              Google Lighthouse performance score out of 100, mobile test, middle result of three runs on {pitch.checkedOn}. Lab numbers shift a few points between runs. The mockup was
              tested as a production build on this laptop, not on live hosting.
            </p>
          </div>
        </section>

        {/* Comparison list */}
        <section aria-labelledby="compare-title" className="mt-16 lg:mt-24">
          <h2 id="compare-title" className="eyebrow text-ember">
            Old vs new
          </h2>
          <div className="mt-5 hidden grid-cols-[0.6fr_1fr_1fr] gap-x-8 border-b border-white/20 pb-3 font-display text-xl font-bold uppercase tracking-[0.12em] lg:grid">
            <span className="text-mist">What</span>
            <span className="text-heat">Today</span>
            <span className="text-cool-bright">After the rebuild</span>
          </div>
          <ul>
            {pitch.rows.map((row) => (
              <li key={row.topic} className="grid gap-x-8 gap-y-3 border-b border-white/12 py-6 lg:grid-cols-[0.6fr_1fr_1fr]">
                <h3 className="display text-3xl text-white">{row.topic}</h3>
                <p className="text-lg leading-relaxed text-mist">
                  <span className="mb-1 block font-display text-sm font-bold uppercase tracking-[0.14em] text-heat lg:hidden">Today</span>
                  {row.before}
                </p>
                <p className="text-lg leading-relaxed text-paper">
                  <span className="mb-1 block font-display text-sm font-bold uppercase tracking-[0.14em] text-cool-bright lg:hidden">After the rebuild</span>
                  {row.after}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <p id="estimate" className="mt-14 scroll-mt-24 text-lg text-mist">
          End of the comparison. On a phone, the Call, Text and Free Estimate bar below is the same one customers see on every page.
        </p>
      </div>
    </div>
  );
}
