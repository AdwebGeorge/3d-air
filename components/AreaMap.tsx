import { site } from "@/lib/site";

/**
 * Stylised map, not a navigation aid: Manvel in the middle, with Pearland, Alvin and
 * Iowa Colony placed by their real bearing and rough distance (about 20 px per km).
 */
const towns = [
  { name: "Pearland", x: 540, y: 66, labelDx: 16, anchor: "start" as const },
  { name: "Alvin", x: 620, y: 376, labelDx: 16, anchor: "start" as const },
  { name: "Iowa Colony", x: 288, y: 344, labelDx: -16, anchor: "end" as const },
];

export default function AreaMap({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/12 bg-ink-850 ${className}`}>
      <svg viewBox="0 0 800 560" className="block h-auto w-full" role="img" aria-label="Map showing 3-D Air in Manvel, Texas, with Pearland to the north-east, Alvin to the south-east and Iowa Colony to the south-west">
        <defs>
          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgb(147 202 234 / 0.07)" strokeWidth="1" />
          </pattern>
          <radialGradient id="map-cool" cx="50%" cy="52%" r="55%">
            <stop offset="0" stopColor="#026eb7" stopOpacity="0.55" />
            <stop offset="1" stopColor="#026eb7" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="560" fill="url(#map-grid)" />
        <rect width="800" height="560" fill="url(#map-cool)" />

        {/* reach rings */}
        {[110, 210, 310].map((r) => (
          <circle key={r} cx="400" cy="290" r={r} fill="none" stroke="rgb(147 202 234 / 0.16)" strokeWidth="1.5" strokeDasharray="3 9" />
        ))}

        {/* highways */}
        <g fill="none" strokeLinecap="round">
          <path d="M352 -10C350 150 344 300 328 570" stroke="rgb(215 216 218 / 0.28)" strokeWidth="7" />
          <path d="M526 -10C536 70 566 220 620 376S652 500 664 570" stroke="rgb(215 216 218 / 0.2)" strokeWidth="5" />
          <path d="M-10 150C160 208 300 255 400 290S560 352 620 376 730 420 810 452" stroke="rgb(215 216 218 / 0.42)" strokeWidth="8" />
        </g>
        <g fontFamily="var(--font-display)" fontWeight="800" fontSize="15" textAnchor="middle" fill="#0a1730">
          <g transform="translate(150 206)">
            <rect x="-17" y="-13" width="34" height="24" rx="5" fill="#d7d8da" />
            <text y="5">6</text>
          </g>
          <g transform="translate(348 110)">
            <rect x="-21" y="-13" width="42" height="24" rx="5" fill="#d7d8da" />
            <text y="5">288</text>
          </g>
          <g transform="translate(588 250)">
            <rect x="-17" y="-13" width="34" height="24" rx="5" fill="#d7d8da" />
            <text y="5">35</text>
          </g>
        </g>

        {/* nearby towns */}
        {towns.map((t) => (
          <g key={t.name}>
            <line x1="400" y1="290" x2={t.x} y2={t.y} stroke="#46a1d7" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
            <circle cx={t.x} cy={t.y} r="13" fill="#040916" stroke="#46a1d7" strokeWidth="3" />
            <circle cx={t.x} cy={t.y} r="4.5" fill="#93caea" />
            <text x={t.x + t.labelDx + (t.anchor === "start" ? 6 : -6)} y={t.y + 9} textAnchor={t.anchor} fontFamily="var(--font-display)" fontWeight="800" fontSize="30" letterSpacing="1" fill="#eef3fb" style={{ textTransform: "uppercase" }}>
              {t.name}
            </text>
          </g>
        ))}

        {/* home base */}
        <circle cx="400" cy="290" r="26" fill="#ed5e3c" fillOpacity="0.25" />
        <circle cx="400" cy="290" r="15" fill="#ed5e3c" stroke="#040916" strokeWidth="4" />
        <text x="400" y="246" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="900" fontSize="52" letterSpacing="1" fill="#fff" style={{ textTransform: "uppercase" }}>
          Manvel
        </text>
        <g transform="translate(400 334)">
          <rect x="-74" y="-15" width="148" height="30" rx="6" fill="#040916" stroke="rgb(255 255 255 / 0.25)" />
          <text y="6" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="17" letterSpacing="1.5" fill="#f8ad30" style={{ textTransform: "uppercase" }}>
            {site.address.street}
          </text>
        </g>
      </svg>
      <span aria-hidden className="pulse-ring pointer-events-none absolute left-1/2 top-[51.8%] -ml-5 -mt-5 h-10 w-10 rounded-full border-2 border-heat" />
    </div>
  );
}
