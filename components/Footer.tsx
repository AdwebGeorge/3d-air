import Image from "next/image";
import Link from "next/link";
import { nav, site, unverified } from "@/lib/site";
import Confirm from "./Confirm";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900 pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Image src="/brand/logo.png" alt="3-D Air" width={1000} height={754} sizes="140px" className="h-24 w-auto" loading="lazy" />
          <p className="mt-5 max-w-xs text-mist">{site.tagline} in Manvel, Texas. Licensed, bonded and insured.</p>
          <p className="mt-3 text-sm text-mist">
            {unverified.license.value}
            <span className="font-mono">______</span>
            <Confirm item="license" />
          </p>
          <p className="mt-1 text-sm text-mist">
            {unverified.founded.value}
            <Confirm item="founded" />
          </p>
          <p className="mt-1 text-sm text-mist">
            Owner: <span className="font-mono">______</span>
            <Confirm item="owner" />
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-ice">Call or text</h2>
          <a href={site.phoneHref} className="display mt-3 block text-4xl text-white hover:text-ember">
            {site.phone}
          </a>
          <address className="mt-4 not-italic leading-relaxed text-mist">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
            <br />
            <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="text-ice underline underline-offset-4 hover:text-white">
              Get directions
            </a>
          </address>
        </div>

        <div>
          <h2 className="eyebrow text-ice">Hours</h2>
          <p className="mt-3 text-white">
            {unverified.hours.value}
            <Confirm item="hours" />
          </p>
          <p className="mt-2 text-mist">
            {unverified.afterHours.value}
            <Confirm item="afterHours" />
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-ice">Explore</h2>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mist hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-mist sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} 3-D Air. Design mockup, not the live site.</p>
          <Link href="/before-after" className="inline-flex items-center gap-2 hover:text-white">
            <span className="placeholder-tag">Pitch only</span> Before / after
          </Link>
        </div>
      </div>
    </footer>
  );
}
