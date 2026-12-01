/** Labeled stand-in for a real photo or asset. No stock imagery anywhere on the site. */
export default function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`placeholder-box flex flex-col items-center justify-center gap-2 rounded-lg p-4 text-center ${className}`}>
      <span className="placeholder-tag">Placeholder</span>
      <span className="text-sm leading-snug text-mist">{label}</span>
    </div>
  );
}

export function PlaceholderTag({ children = "Placeholder" }: { children?: React.ReactNode }) {
  return <span className="placeholder-tag">{children}</span>;
}
