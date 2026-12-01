import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { PhoneIcon } from "./Icons";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 lg:px-8">
        <Link href="/" aria-label="3-D Air home" className="flex shrink-0 items-center">
          <Image src="/brand/logo.png" alt="3-D Air" width={1000} height={754} sizes="64px" className="h-11 w-auto" loading="eager" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-[1.05rem] font-bold uppercase tracking-[0.12em] text-mist transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phoneHref} className="btn btn-heat btn-sm">
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Call</span> {site.phone}
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
