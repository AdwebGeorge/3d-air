import type { ReactNode } from "react";

export type FaqItem = { q: string; a: ReactNode };

/** Native <details> accordion: no JavaScript, keyboard accessible by default. */
export default function FAQ({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-white/12 border-y border-white/12">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-2xl font-bold uppercase tracking-wide text-white [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-xl text-ember transition-transform duration-500 ease-air group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="max-w-2xl pb-6 text-lg leading-relaxed text-mist">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
