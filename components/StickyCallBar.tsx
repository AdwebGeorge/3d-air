import { site } from "@/lib/site";
import Confirm from "./Confirm";
import { MessageIcon, PhoneIcon } from "./Icons";

/**
 * Mobile-only bar pinned to the bottom of every page: Call | Text | Free Estimate.
 * "Free Estimate" jumps to the element with id="estimate", which every page provides.
 */
export default function StickyCallBar() {
  return (
    <nav
      aria-label="Contact 3-D Air"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-ink-950 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid h-[4.25rem] grid-cols-[1fr_0.8fr_1.25fr] gap-2 p-2">
        <a href={site.phoneHref} className="flex items-center justify-center gap-2 rounded-lg bg-heat font-display text-xl font-extrabold uppercase tracking-wide text-ink-950">
          <PhoneIcon className="h-5 w-5" />
          Call
        </a>
        <a href={site.smsHref} className="relative flex items-center justify-center gap-2 rounded-lg bg-ink-700 font-display text-xl font-extrabold uppercase tracking-wide text-white">
          <MessageIcon className="h-5 w-5" />
          Text
          <Confirm item="texting" className="absolute -top-1.5 right-1 !ml-0 !bg-ink-950" />
        </a>
        <a href="#estimate" className="flex items-center justify-center whitespace-nowrap rounded-lg font-display text-xl font-extrabold uppercase tracking-wide text-ember shadow-[inset_0_0_0_2px_var(--color-heat)]">
          Free Estimate
        </a>
      </div>
    </nav>
  );
}
