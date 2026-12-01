"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { services, site } from "@/lib/site";
import { box, floorMatrix, percent, poly, strip, VIEW, type V3 } from "@/lib/iso";
import { ArrowIcon, PhoneIcon, serviceIcons } from "./Icons";

/* ------------------------------------------------------------------ */
/* Scene data                                                          */
/* ------------------------------------------------------------------ */

type Tone = { top: string; left: string; right: string };
const WALL: Tone = { top: "#5a78b3", left: "#2f4b82", right: "#243c6c" };
const STEEL: Tone = { top: "#6f8fca", left: "#3d5c98", right: "#31508a" };
const SOFT: Tone = { top: "#cdd9ef", left: "#8ea3c9", right: "#7a90b8" };
const LINEN: Tone = { top: "#f1f5fb", left: "#b9c6de", right: "#a3b2cf" };
const DARK: Tone = { top: "#2b3f66", left: "#1c2c4c", right: "#162340" };
const CHROME: Tone = { top: "#eceef1", left: "#bcc1cb", right: "#9aa1ae" };
const CONCRETE: Tone = { top: "#3a4a68", left: "#27344d", right: "#1f2a40" };

/** Rooms, back to front. `step` is the scroll step at which cool air reaches the room. */
const rooms = [
  { id: "bedroom", label: "Bedroom", x0: 0, y0: 0, x1: 5, y1: 4, step: 3, floor: "#1d3159" },
  { id: "hall", label: "", x0: 5, y0: 0, x1: 7, y1: 4, step: 1, floor: "#1a2c50" },
  { id: "garage", label: "Garage", x0: 7, y0: 0, x1: 12, y1: 4, step: 4, floor: "#18294a" },
  { id: "living", label: "Living room", x0: 0, y0: 4, x1: 7, y1: 8, step: 2, floor: "#213864" },
  { id: "kitchen", label: "Kitchen", x0: 7, y0: 4, x1: 12, y1: 8, step: 5, floor: "#1e335c" },
] as const;

/** Where each service's hotspot floats. Order matches `services` in lib/site.ts. */
const anchors: V3[] = [
  [13.8, 1.9, 2.75], // AC repair: above the outdoor condenser
  [6.15, 0.85, 2.95], // Installation: indoor unit
  [2.3, 6.3, 0.9], // Maintenance: living room
  [1.6, 1.9, 1.35], // Heating: bedroom
  [9.7, 0.2, 2.75], // Mini-splits: wall unit in the garage
  [9.6, 6.35, 1.55], // Indoor air quality: kitchen
];

/** Air runs. `from` is the scroll step that switches the run on. */
const streams: { a: V3; b: V3; from: number; warmAt?: number; warm?: boolean }[] = [
  { a: [13.8, 1.9, 1.05], b: [13.8, 1.9, 2.5], from: 0, warm: true }, // heat leaving through the condenser
  { a: [6.15, 1.5, 0.1], b: [6.15, 4.9, 0.1], from: 1 }, // out of the unit, down the hall
  { a: [6.15, 4.6, 0.1], b: [6.15, 7.7, 0.1], from: 2 }, // into the living room
  { a: [6.0, 4.62, 0.1], b: [0.5, 4.62, 0.1], from: 2 },
  { a: [5.9, 3.5, 0.1], b: [0.5, 3.5, 0.1], from: 3, warmAt: 3 }, // through the bedroom door
  { a: [6.4, 3.2, 0.1], b: [11.6, 3.2, 0.1], from: 4 }, // into the garage
  { a: [9.7, 0.45, 1.9], b: [9.7, 2.9, 0.5], from: 4 }, // from the mini-split
  { a: [6.4, 5.5, 0.1], b: [11.6, 5.5, 0.1], from: 5 }, // across to the kitchen
];

const STEPS = services.length;

/* ------------------------------------------------------------------ */
/* Drawing helpers                                                     */
/* ------------------------------------------------------------------ */

function Box({ at, tone }: { at: [number, number, number, number, number, number]; tone: Tone }) {
  const b = box(...at);
  return (
    <>
      <polygon points={b.left} fill={tone.left} />
      <polygon points={b.right} fill={tone.right} />
      <polygon points={b.top} fill={tone.top} />
    </>
  );
}

/** A window on one of the two tall back walls. */
function WindowOn({ wall, from, to, z0, z1 }: { wall: "x" | "y"; from: number; to: number; z0: number; z1: number }) {
  const p = (t: number, z: number): V3 => (wall === "y" ? [t, 0, z] : [0, t, z]);
  const mid = (from + to) / 2;
  return (
    <g>
      <polygon points={poly(p(from, z0), p(to, z0), p(to, z1), p(from, z1))} fill="#8cc4ee" fillOpacity="0.32" stroke="#b6c9e8" strokeWidth="2.5" />
      <polyline points={poly(p(mid, z0), p(mid, z1))} stroke="#b6c9e8" strokeWidth="1.5" fill="none" />
    </g>
  );
}

function HouseArt({ step }: { step: number }) {
  return (
    <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className="block h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="yard-heat" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#ed5e3c" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ed5e3c" stopOpacity="0.04" />
        </radialGradient>
        <radialGradient id="unit-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#93caea" stopOpacity="0.75" />
          <stop offset="1" stopColor="#93caea" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g stroke="rgb(255 255 255 / 0.07)" strokeWidth="1" strokeLinejoin="round">
        {/* ground: it stays hot outside the whole time */}
        <Box at={[-0.8, -0.8, -0.62, 15.4, 9, -0.3]} tone={{ top: "#0c1a34", left: "#081226", right: "#060e1e" }} />
        <polygon points={poly([-0.8, -0.8, -0.3], [15.4, -0.8, -0.3], [15.4, 9, -0.3], [-0.8, 9, -0.3])} fill="url(#yard-heat)" stroke="none" />

        {/* slab and the two tall back walls */}
        <Box at={[0, 0, -0.3, 12.25, 8.25, 0]} tone={{ top: "#1a2c50", left: "#152646", right: "#101d38" }} />
        <Box at={[-0.25, -0.25, 0, 12.25, 0, 2.8]} tone={{ top: WALL.top, left: "#2e4c84", right: WALL.right }} />
        <Box at={[-0.25, 0, 0, 0, 8.25, 2.8]} tone={{ top: WALL.top, left: WALL.left, right: "#223a69" }} />

        {/* floors with their temperature */}
        {rooms.map((r) => {
          const pts = poly([r.x0, r.y0, 0], [r.x1, r.y0, 0], [r.x1, r.y1, 0], [r.x0, r.y1, 0]);
          return (
            <g key={r.id} data-cool={step >= r.step}>
              <polygon points={pts} fill={r.floor} />
              <polygon className="tint-hot" points={pts} fill="#f0683a" fillOpacity="0.62" stroke="none" />
              <polygon className="tint-cool" points={pts} fill="#46a1d7" fillOpacity="0.34" stroke="none" />
            </g>
          );
        })}
        <g stroke="none" fill="#fff" fillOpacity="0.5" fontSize="15" fontWeight="700" letterSpacing="3" style={{ fontFamily: "var(--font-display)", textTransform: "uppercase" }}>
          <text transform={floorMatrix([3.05, 3.9, 0])} textAnchor="end">Bedroom</text>
          <text transform={floorMatrix([11.6, 3.9, 0])} textAnchor="end">Garage</text>
          <text transform={floorMatrix([3.4, 7.85, 0])} textAnchor="end">Living room</text>
          <text transform={floorMatrix([11.6, 7.85, 0])} textAnchor="end">Kitchen</text>
        </g>

        {/* windows */}
        <WindowOn wall="y" from={1.4} to={3.6} z0={1} z1={2.2} />
        <WindowOn wall="y" from={7.7} to={8.6} z0={1.1} z1={2.2} />
        <WindowOn wall="x" from={1.2} to={2.9} z0={1} z1={2.2} />
        <WindowOn wall="x" from={5.3} to={7.4} z0={0.9} z1={2.3} />

        {/* --- bedroom --- */}
        <Box at={[0.5, 0.25, 0, 2.7, 0.42, 1.1]} tone={STEEL} />
        <Box at={[0.5, 0.42, 0, 2.7, 3.3, 0.4]} tone={DARK} />
        <Box at={[0.5, 0.42, 0.4, 2.7, 3.3, 0.62]} tone={SOFT} />
        <Box at={[0.72, 0.55, 0.62, 1.5, 1.2, 0.8]} tone={LINEN} />
        <Box at={[1.7, 0.55, 0.62, 2.48, 1.2, 0.8]} tone={LINEN} />
        <Box at={[0.5, 1.75, 0.62, 2.7, 3.3, 0.68]} tone={{ top: "#5f86c9", left: "#4469a9", right: "#3a5c98" }} />
        <Box at={[3.0, 0.3, 0, 3.6, 0.9, 0.55]} tone={STEEL} />

        {/* --- hall: partition, indoor unit --- */}
        <Box at={[5, 0, 0, 5.2, 2.5, 1]} tone={WALL} />
        <Box at={[5.65, 0.35, 0, 6.65, 1.35, 2]} tone={CHROME} />
        <polyline points={poly([5.8, 1.35, 1.55], [6.5, 1.35, 1.55])} stroke="#6f7888" strokeWidth="2" fill="none" />
        <polyline points={poly([5.8, 1.35, 1.35], [6.5, 1.35, 1.35])} stroke="#6f7888" strokeWidth="2" fill="none" />
        <polyline points={poly([5.8, 1.35, 1.15], [6.5, 1.35, 1.15])} stroke="#6f7888" strokeWidth="2" fill="none" />
        <Box at={[5.82, 0.52, 2, 6.48, 1.18, 2.45]} tone={{ top: "#c9ced6", left: "#959cab", right: "#7c8494" }} />
        <Box at={[5, 3.7, 0, 5.2, 4.2, 1]} tone={WALL} />
        <Box at={[7, 0, 0, 7.2, 2.6, 1]} tone={WALL} />

        {/* --- garage: storage, bench, mini-split on the back wall --- */}
        <Box at={[9.0, 0, 2.0, 10.4, 0.3, 2.4]} tone={LINEN} />
        <polyline points={poly([9.1, 0.3, 2.08], [10.3, 0.3, 2.08])} stroke="#7f8ba3" strokeWidth="2" fill="none" />
        <Box at={[7.55, 0.25, 0, 8.3, 1, 0.6]} tone={DARK} />
        <Box at={[7.7, 0.35, 0.6, 8.2, 0.85, 1]} tone={STEEL} />
        <Box at={[10.5, 0.2, 0, 11.75, 0.9, 0.9]} tone={STEEL} />
        <Box at={[10.5, 0.2, 0.9, 11.75, 0.9, 0.97]} tone={{ top: "#93a9d3", left: "#5672a8", right: "#4a659a" }} />
        <Box at={[7, 3.8, 0, 7.2, 4.2, 1]} tone={WALL} />

        {/* --- walls between back and front rooms --- */}
        <Box at={[0, 4, 0, 3.2, 4.2, 1]} tone={WALL} />
        <Box at={[4.4, 4, 0, 5.2, 4.2, 1]} tone={WALL} />
        <Box at={[7.2, 4, 0, 8.8, 4.2, 1]} tone={WALL} />
        <Box at={[10, 4, 0, 12, 4.2, 1]} tone={WALL} />

        {/* --- living room: thermostat, rug, table, sofa --- */}
        <polygon points={poly([0, 4.5, 1.5], [0, 4.82, 1.5], [0, 4.82, 1.82], [0, 4.5, 1.82])} fill="#f1f5fb" />
        <polygon points={poly([1.2, 4.95, 0], [3.7, 4.95, 0], [3.7, 7.5, 0], [1.2, 7.5, 0])} fill="#2c4f8c" />
        <polygon points={poly([1.45, 5.2, 0], [3.45, 5.2, 0], [3.45, 7.25, 0], [1.45, 7.25, 0])} fill="none" stroke="rgb(255 255 255 / 0.22)" />
        <Box at={[0.1, 5.5, 0, 0.5, 7.2, 0.5]} tone={DARK} />
        <Box at={[2.0, 5.75, 0, 2.9, 6.7, 0.34]} tone={STEEL} />
        <Box at={[4.5, 4.9, 0, 5.75, 5.08, 0.62]} tone={SOFT} />
        <Box at={[4.5, 5.08, 0, 5.45, 7.3, 0.42]} tone={SOFT} />
        <Box at={[5.45, 5.08, 0, 5.75, 7.3, 0.88]} tone={{ top: "#b9c8e4", left: "#8297c0", right: "#6f85b0" }} />
        <Box at={[4.5, 7.3, 0, 5.75, 7.48, 0.62]} tone={SOFT} />

        {/* --- kitchen: counters, island, stools --- */}
        <Box at={[7, 4.2, 0, 7.2, 5.1, 1]} tone={WALL} />
        <Box at={[7.4, 4.22, 0, 8.7, 4.85, 0.9]} tone={STEEL} />
        <Box at={[7.4, 4.22, 0.9, 8.7, 4.85, 0.96]} tone={LINEN} />
        <Box at={[10.1, 4.22, 0, 11.9, 4.85, 0.9]} tone={STEEL} />
        <Box at={[10.1, 4.22, 0.9, 11.9, 4.85, 0.96]} tone={LINEN} />
        <Box at={[8.5, 5.9, 0, 10.7, 6.8, 0.9]} tone={DARK} />
        <Box at={[8.4, 5.82, 0.9, 10.8, 6.88, 0.97]} tone={LINEN} />
        <Box at={[8.75, 7.05, 0, 9.1, 7.4, 0.55]} tone={STEEL} />
        <Box at={[9.45, 7.05, 0, 9.8, 7.4, 0.55]} tone={STEEL} />
        <Box at={[10.15, 7.05, 0, 10.5, 7.4, 0.55]} tone={STEEL} />

        {/* --- low front walls, with a gap for the front door --- */}
        <Box at={[12, 0, 0, 12.25, 8, 0.45]} tone={WALL} />
        <Box at={[0, 8, 0, 5.2, 8.25, 0.45]} tone={WALL} />
        <Box at={[6.4, 8, 0, 12.25, 8.25, 0.45]} tone={WALL} />

        {/* --- outside: pad, refrigerant line, condenser --- */}
        <Box at={[12.9, 1.0, -0.3, 14.7, 2.8, -0.2]} tone={CONCRETE} />
        <polyline points={poly([13.2, 1.5, -0.2], [12.25, 1.5, -0.2], [12.25, 1.5, 0.3])} stroke="#f1853d" strokeWidth="3" strokeLinecap="round" fill="none" />
        <Box at={[13.15, 1.25, -0.2, 14.45, 2.55, 0.95]} tone={CHROME} />
        {[0, 0.2, 0.4, 0.6].map((z) => (
          <g key={z} stroke="#6f7888" strokeWidth="2" fill="none">
            <polyline points={poly([13.3, 2.55, z + 0.02], [14.3, 2.55, z + 0.02])} />
            <polyline points={poly([14.45, 1.4, z + 0.02], [14.45, 2.4, z + 0.02])} />
          </g>
        ))}
        <ellipse {...ellipseAt([13.8, 1.9, 0.95], 0.52)} fill="#141d30" stroke="#6f7888" strokeWidth="2" />
      </g>

      {/* glows that switch on with their step */}
      <ellipse className="glow" data-on={step >= 1} {...ellipseAt([6.15, 0.85, 1.1], 1.7)} fill="url(#unit-glow)" />
      <ellipse className="glow" data-on={step >= 4} {...ellipseAt([9.7, 0.4, 2.1], 1.3)} fill="url(#unit-glow)" />
      <g className="glow" data-on={step >= 5} fill="#f1f5fb">
        {(
          [
            [8.2, 6.4, 1.5, 5],
            [9.4, 5.4, 1.9, 4],
            [10.6, 6.5, 1.4, 6],
            [11.2, 5.3, 1.1, 4],
            [9.9, 7.2, 1.2, 5],
            [8.0, 5.3, 0.9, 3.5],
          ] as const
        ).map(([x, y, z, s], i) => (
          <path key={i} d={sparkle([x, y, z], s)} />
        ))}
      </g>
    </svg>
  );
}

/** Ellipse that reads as a circle lying on the ground at a world point. */
function ellipseAt(p: V3, r: number) {
  const { left, top } = percent(p);
  const cx = (parseFloat(left) / 100) * VIEW.w;
  const cy = (parseFloat(top) / 100) * VIEW.h;
  return { cx, cy, rx: r * 1.2247 * 44, ry: r * 0.7071 * 44 };
}

/** Four-point sparkle for "clean air". */
function sparkle(p: V3, s: number) {
  const { left, top } = percent(p);
  const x = (parseFloat(left) / 100) * VIEW.w;
  const y = (parseFloat(top) / 100) * VIEW.h;
  const k = s * 0.22;
  return `M${x} ${y - s}L${x + k} ${y - k}L${x + s} ${y}L${x + k} ${y + k}L${x} ${y + s}L${x - k} ${y + k}L${x - s} ${y}L${x - k} ${y - k}Z`;
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

/**
 * Signature section. The house is pinned while the visitor scrolls through six steps;
 * each step is a service, and from step two on each one sends cool air into another room.
 * Hotspots are real buttons and jump the scroll position to their step.
 */
export default function HouseCutaway() {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [live, setLive] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(STEPS - 1, Math.max(0, Math.floor(p * STEPS)));
    setStep((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "-20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function goTo(i: number) {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / STEPS) * travel, behavior: reduce ? "auto" : "smooth" });
  }

  const active = services[step];
  const ActiveIcon = serviceIcons[active.key];

  const detail = (
    <div key={active.key} className="fade-in">
      <p className="flex items-center gap-3 font-display text-lg font-bold uppercase tracking-[0.16em] text-ice">
        <span className="tabular-nums text-white/50">
          0{step + 1} / 0{STEPS}
        </span>
        <ActiveIcon className="h-5 w-5" />
      </p>
      <h3 className="display mt-2 text-4xl text-white lg:text-6xl">{active.name}</h3>
      <p className="mt-2 max-w-md text-base leading-snug text-mist lg:mt-4 lg:text-lg lg:leading-relaxed">{active.short}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 lg:mt-6">
        <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-wide text-ember hover:text-amber">
          <PhoneIcon className="h-5 w-5" /> Call {site.phone}
        </a>
        {active.href && (
          <Link href={active.href} className="inline-flex min-h-11 items-center gap-2 font-display text-xl font-bold uppercase tracking-wide text-white hover:text-ice">
            See the {active.name} page <ArrowIcon className="h-5 w-5" />
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} id="services" className="relative h-[370svh]" aria-labelledby="house-title">
      <div className="sticky top-0 h-svh overflow-hidden bg-ink-950 pt-16 pb-[4.25rem] lg:pb-0">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "radial-gradient(70% 60% at 68% 55%, rgb(2 110 183 / 0.22), transparent 70%)" }}
        />
        <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 py-4 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:grid-rows-1 lg:items-center lg:gap-8 lg:px-8 lg:py-8">
          {/* heading + (desktop) detail and step list */}
          <div>
            <p className="eyebrow text-ember [@media(max-height:720px)]:hidden">What we do, room by room</p>
            <h2 id="house-title" className="display mt-1 text-[clamp(2.4rem,9vw,3.25rem)] text-white lg:mt-3 lg:text-7xl">
              Follow the cool air.
            </h2>
            <div className="mt-8 hidden min-h-[17.5rem] lg:block">{detail}</div>
            <ol className="mt-4 hidden grid-cols-2 gap-x-6 border-t border-white/12 pt-4 lg:grid">
              {services.map((s, i) => (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === step ? "step" : undefined}
                    className={`flex min-h-11 w-full items-center gap-3 text-left font-display text-xl font-bold uppercase tracking-wide transition-colors duration-500 ${i === step ? "text-white" : "text-mist/70 hover:text-white"}`}
                  >
                    <span className={`h-0.5 w-6 transition-colors duration-500 ${i === step ? "bg-heat" : i < step ? "bg-cool-bright" : "bg-white/20"}`} />
                    {s.name}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* the house */}
          <div className="grid min-h-0 place-items-center [container-type:size] lg:h-[min(78svh,44rem)]">
            <div className="house relative aspect-[10/7] w-[min(114cqw,calc(100cqh*10/7))] lg:w-[min(100cqw,calc(100cqh*10/7))]" data-live={live}>
              <HouseArt step={step} />

              {/* condenser fan */}
              <div className="pointer-events-none absolute w-[5.6%] -translate-x-1/2 -translate-y-1/2" style={{ ...percent([13.8, 1.9, 0.97]), aspectRatio: "1 / 0.577" }} aria-hidden>
                <div className="absolute left-0 top-1/2 aspect-square w-full -translate-y-1/2 scale-y-[0.577]">
                  <div
                    className="spin h-full w-full rounded-full"
                    style={{ background: "conic-gradient(#d7d8da 0 55deg, transparent 55deg 120deg, #d7d8da 120deg 175deg, transparent 175deg 240deg, #d7d8da 240deg 295deg, transparent 295deg 360deg)" }}
                  />
                </div>
              </div>

              {/* moving air */}
              {streams.map((s, i) => (
                <div key={i} className="stream" style={strip(s.a, s.b)} data-on={step >= s.from} data-warm={s.warm || s.warmAt === step} aria-hidden>
                  <i />
                </div>
              ))}

              {/* hotspots */}
              {services.map((s, i) => {
                const Icon = serviceIcons[s.key];
                const on = i === step;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`${s.name}: step ${i + 1} of ${STEPS}`}
                    aria-pressed={on}
                    style={percent(anchors[i])}
                    className="group absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    {on && <span aria-hidden className="pulse-ring absolute inset-0 rounded-full bg-heat" />}
                    <span
                      className={`relative grid h-11 w-11 place-items-center rounded-full border-2 transition-[background-color,border-color,color,transform] duration-500 ease-air lg:h-12 lg:w-12 ${
                        on ? "scale-110 border-heat bg-heat text-ink-950" : i < step ? "border-cool-bright bg-ink-950/90 text-ice" : "border-white/45 bg-ink-950/90 text-white group-hover:border-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`pointer-events-none absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded bg-ink-950/85 px-2 py-1 font-display text-sm font-bold uppercase tracking-[0.12em] lg:block ${on ? "text-white" : "text-mist"}`}
                    >
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* mobile detail + step dots */}
          <div className="lg:hidden">
            <div className="min-h-[10.5rem]">{detail}</div>
            <div className="mt-1 flex gap-1.5" role="group" aria-label="Services">
              {services.map((s, i) => (
                <button key={s.key} type="button" onClick={() => goTo(i)} aria-label={s.name} aria-current={i === step ? "step" : undefined} className="flex h-8 flex-1 items-center">
                  <span className={`h-1 w-full rounded-full transition-colors duration-500 ${i === step ? "bg-heat" : i < step ? "bg-cool-bright" : "bg-white/20"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
