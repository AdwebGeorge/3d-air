const STAR = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L10 14.9l-5.3 2.8 1.1-5.9L1.5 7.7l5.9-.8L10 1.5Z";

/** Five stars with the last one partly filled to match the rating (4.9 of 5 = 98% wide). */
export default function Stars({ rating = 4.9, className = "h-5" }: { rating?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span className={`relative inline-block aspect-[5/1] ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
      <Row className="text-white/20" />
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <Row className="text-sun" style={{ width: `${10000 / pct}%`, maxWidth: "none" }} />
      </span>
    </span>
  );
}

function Row({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 20" className={`block h-full ${className ?? ""}`} style={style} fill="currentColor" aria-hidden>
      {[0, 20, 40, 60, 80].map((x) => (
        <path key={x} d={STAR} transform={`translate(${x} 0.5)`} />
      ))}
    </svg>
  );
}
