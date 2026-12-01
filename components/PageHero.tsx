import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";
import Stars from "./Stars";

/** Top of every inner page: breadcrumb, poster headline, lead, rating and the two actions. */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  tone = "heat",
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  lead: React.ReactNode;
  tone?: "heat" | "cool";
}) {
  const glow =
    tone === "heat"
      ? "radial-gradient(90% 90% at 0% 0%, rgb(234 64 57 / 0.5), transparent 60%), radial-gradient(70% 90% at 100% 100%, rgb(2 110 183 / 0.4), transparent 62%)"
      : "radial-gradient(90% 90% at 100% 0%, rgb(2 110 183 / 0.6), transparent 60%), radial-gradient(70% 90% at 0% 100%, rgb(237 94 60 / 0.3), transparent 62%)";
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-16">
      <div aria-hidden className="absolute inset-0" style={{ background: glow }} />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 lg:px-8 lg:pb-24 lg:pt-14">
        <nav aria-label="Breadcrumb" className="text-sm text-mist">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-paper">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mt-8 text-amber">{eyebrow}</p>
        <h1 className="display rise mt-3 max-w-5xl text-[clamp(3.5rem,13vw,10rem)] text-white">{title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-paper lg:text-2xl">{lead}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-mist">
          <Stars rating={site.rating} className="h-5" />
          <span>
            <strong className="text-white">{site.rating}</strong> from {site.reviewCount} Google reviews
          </span>
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn btn-heat">
            <PhoneIcon className="h-5 w-5" /> Call {site.phone}
          </a>
          <a href="#estimate" className="btn btn-line">
            Get a free estimate
          </a>
        </div>
      </div>
    </section>
  );
}
