import { reviews, type ReviewKey } from "@/lib/site";
import Stars from "./Stars";

const sizes = {
  poster: "display text-[clamp(3.25rem,11vw,10rem)] text-white",
  feature: "display text-[clamp(2.5rem,5.4vw,4.75rem)] text-white",
  standard: "font-sans text-2xl font-medium leading-snug text-paper sm:text-3xl",
} as const;

/**
 * One real customer quote, verbatim. Used at three sizes: `poster` for the oversized
 * opener on the home page, `feature` for editorial pull quotes, `standard` inside page copy.
 */
export default function ReviewBlock({
  review,
  size = "feature",
  tone = "heat",
  className = "",
}: {
  review: ReviewKey;
  size?: keyof typeof sizes;
  tone?: "heat" | "cool";
  className?: string;
}) {
  const r = reviews[review];
  return (
    <figure className={className}>
      <blockquote className={sizes[size]}>
        <span aria-hidden className={tone === "heat" ? "text-heat" : "text-cool-bright"}>
          “
        </span>
        {r.quote}
        <span aria-hidden className={tone === "heat" ? "text-heat" : "text-cool-bright"}>
          ”
        </span>
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-display text-2xl font-bold uppercase tracking-wide text-white">{r.name}</span>
        <Stars rating={5} className="h-4" />
        <span className="text-sm text-mist">Google review</span>
      </figcaption>
    </figure>
  );
}
