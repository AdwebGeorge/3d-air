"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

type Particle = { x: number; y: number; vx: number; vy: number; seed: number; speed: number; len: number; alpha: number };

const HOT = [248, 150, 70];
const COOL = [165, 216, 248];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Airflow drawn on one canvas. In the heat the particles rise and wander like shimmer;
 * as the hero cools (progress 0 -> 1) they settle into a steady breeze blowing from the fan.
 * On desktop they lean toward the cursor. Phones get a handful of particles and no pointer tracking.
 * Loaded after first paint and paused whenever the hero is off screen.
 */
export default function AirParticles({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const small = window.innerWidth < 768;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    const count = small ? 14 : 70;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let last = 0;
    const pointer = { x: 0, y: 0, active: false };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
    };
    resize();

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      seed: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.6,
      len: 10 + Math.random() * 22,
      alpha: 0.12 + Math.random() * 0.38,
    }));

    const frame = (t: number) => {
      if (!running) return;
      const dt = Math.min((t - last) / 16.7 || 1, 3);
      last = t;
      const p = progress.get();
      const r = Math.round(mix(HOT[0], COOL[0], p));
      const g = Math.round(mix(HOT[1], COOL[1], p));
      const b = Math.round(mix(HOT[2], COOL[2], p));
      ctx.clearRect(0, 0, w, h);

      for (const q of particles) {
        // heat: slow, wavering rise.  cool: steady stream from right to left.
        const hotX = Math.sin(q.seed + t * 0.0007) * 0.35;
        const hotY = -(0.25 + q.speed * 0.4);
        const coolX = -(1.1 + q.speed * 1.9);
        const coolY = Math.sin(q.seed * 3 + t * 0.0006 + q.x * 0.004) * 0.22;
        let tx = mix(hotX, coolX, p);
        let ty = mix(hotY, coolY, p);

        if (pointer.active) {
          const dx = pointer.x - q.x;
          const dy = pointer.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 260 && d > 1) {
            const pull = (1 - d / 260) * 1.6;
            tx += (dx / d) * pull;
            ty += (dy / d) * pull;
          }
        }

        q.vx += (tx - q.vx) * 0.045 * dt;
        q.vy += (ty - q.vy) * 0.045 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        if (q.x < -40) q.x = w + 40;
        if (q.x > w + 40) q.x = -40;
        if (q.y < -40) q.y = h + 40;
        if (q.y > h + 40) q.y = -40;

        const v = Math.hypot(q.vx, q.vy) || 1;
        const tail = q.len * (0.35 + Math.min(v, 3) * 0.3);
        ctx.strokeStyle = `rgba(${r},${g},${b},${q.alpha})`;
        ctx.lineWidth = 1 + q.speed;
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        ctx.lineTo(q.x - (q.vx / v) * tail, q.y - (q.vy / v) * tail);
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting && !document.hidden ? start() : stop()));
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = e.clientY < rect.bottom;
    };
    const onLeave = () => (pointer.active = false);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);
    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
