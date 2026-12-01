"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as m from "framer-motion/m";
import {
  useAnimationFrame,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { site } from "@/lib/site";
import { ArrowIcon, PhoneIcon } from "./Icons";
import Stars from "./Stars";
import TiltCard from "./TiltCard";

/* Where the fan sits inside the logo artwork (measured from the 1000 x 754 source file). */
const FAN = { left: "35.3%", top: "14.589%", width: "27.8%" };

/**
 * "From heat to comfort": the scene is pinned for one extra screen of scrolling.
 * A looping video of a running condenser sits at the back. Over it, scroll progress 0 -> 1
 * fades the heat haze out and the cool air in, drops the thermostat from 98 to 72, and spins
 * the logo's fan up. Only opacity and transforms change.
 *
 * The video never blocks first paint: a small poster image shows immediately, and the video
 * file (public/hero) is fetched once the page is idle. It is skipped for reduced-motion and
 * data-saver visitors, and paused whenever the hero is off screen.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const fanRef = useRef<HTMLDivElement>(null);
  const tempRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const angle = useRef(0);
  const onScreen = useRef(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [videoOn, setVideoOn] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 110, damping: 28 });

  const hot = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const cool = useTransform(scrollYProgress, [0.08, 0.9], [0, 1]);
  const temp = useTransform(scrollYProgress, [0, 0.88], [98, 72]);
  const hazeY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  useMotionValueEvent(temp, "change", (v) => {
    if (tempRef.current) tempRef.current.textContent = String(Math.round(v));
    if (statusRef.current) statusRef.current.textContent = v > 97 ? "AC off" : v > 72.5 ? "Cooling down" : "Comfortable";
  });

  // Fan: lazy turn in the heat, up to speed as the room cools, and a kick from scroll velocity.
  useAnimationFrame((_, delta) => {
    if (reduce || !onScreen.current || !fanRef.current) return;
    const base = 26 + scrollYProgress.get() * 250;
    const kick = Math.min(Math.abs(velocity.get()) * 0.5, 1500);
    angle.current = (angle.current + ((base + kick) * Math.min(delta, 64)) / 1000) % 360;
    fanRef.current.style.transform = `rotate(${angle.current.toFixed(2)}deg)`;
  });

  // The condenser in the video turns lazily in the heat and comes up to speed as the scene cools.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const video = videoRef.current;
    if (!video || !video.currentSrc) return;
    const rate = 0.5 + Math.min(Math.max(p, 0), 1) * 0.7;
    if (Math.abs(video.playbackRate - rate) > 0.05) video.playbackRate = rate;
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      onScreen.current = e.isIntersecting;
      const video = videoRef.current;
      if (!video || !video.currentSrc) return;
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fetch the video only after the page is idle, with the smaller portrait cut on phones.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(
      () => {
        video.src = window.matchMedia("(max-width: 767px)").matches ? "/hero/hero-mobile.mp4" : "/hero/hero-desktop.mp4";
        video.playbackRate = 0.5;
        video.play().catch(() => {}); // autoplay refused (e.g. low power mode): the poster stays
      },
      { timeout: 2500 },
    );
    return () => cancel(id);
  }, [reduce]);

  return (
    <section ref={sectionRef} className="relative h-[165svh] lg:h-[210svh]" aria-label="3-D Air heating and air, Manvel, Texas">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* --- scene: video, scrim, hot layer, cool layer --- */}
        <div aria-hidden className="absolute inset-0 bg-ink-950" />
        <m.div aria-hidden style={{ y: videoY }} className="absolute -inset-y-10 inset-x-0 will-change-transform">
          <picture>
            <source media="(max-width: 767px)" srcSet="/hero/poster-mobile.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/poster-desktop.webp" alt="" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            disablePictureInPicture
            onPlaying={() => setVideoOn(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-air ${videoOn ? "opacity-100" : "opacity-0"}`}
          />
        </m.div>
        {/* scrim: keeps the headline readable over bright footage; heavier on the text side on desktop */}
        <div aria-hidden className="absolute inset-0 bg-ink-950/70 lg:hidden" />
        <div aria-hidden className="absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(90deg, rgb(4 9 22 / 0.88) 0%, rgb(4 9 22 / 0.7) 45%, rgb(4 9 22 / 0.5) 100%)" }} />

        <m.div aria-hidden style={{ opacity: hot, y: hazeY }} className="absolute -inset-y-24 inset-x-0 will-change-[opacity,transform]">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 80% at 85% 100%, rgb(234 64 57 / 0.8), transparent 64%), radial-gradient(100% 75% at 0% 95%, rgb(241 133 61 / 0.62), transparent 62%), radial-gradient(60% 55% at 72% 42%, rgb(248 173 48 / 0.26), transparent 70%), linear-gradient(180deg, rgb(234 64 57 / 0.3), rgb(237 94 60 / 0.48))",
            }}
          />
          <div className="haze -bottom-[25%] -left-[15%] h-[75vmax] w-[75vmax]" style={{ background: "radial-gradient(closest-side, rgb(248 173 48 / 0.42), transparent)" }} />
          <div className="haze -right-[20%] top-0 h-[65vmax] w-[65vmax]" style={{ background: "radial-gradient(closest-side, rgb(234 64 57 / 0.5), transparent)", animationDelay: "-7s" }} />
        </m.div>
        <m.div aria-hidden style={{ opacity: cool }} className="absolute inset-0 will-change-[opacity]">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(115% 80% at 88% 18%, rgb(2 110 183 / 0.6), transparent 62%), radial-gradient(90% 70% at 0% 100%, rgb(70 161 215 / 0.3), transparent 60%), linear-gradient(180deg, rgb(2 110 183 / 0.3), rgb(2 110 183 / 0.22))",
            }}
          />
        </m.div>
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgb(4 9 22 / 0.6) 0%, transparent 22%, transparent 68%, rgb(4 9 22 / 0.95) 100%)" }} />

        {/* --- content --- */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pt-16 pb-[5.25rem] lg:px-8 lg:pb-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-x-12 lg:gap-y-6">
            {/* thermostat */}
            <div className="col-start-1 row-start-1 flex items-center gap-3 self-center lg:self-end">
              <span className="relative h-3 w-3 shrink-0" aria-hidden>
                <m.span style={{ opacity: hot }} className="absolute inset-0 rounded-full bg-heat" />
                <m.span style={{ opacity: cool }} className="absolute inset-0 rounded-full bg-cool-bright" />
              </span>
              <p className="flex flex-col font-display font-bold uppercase text-white lg:flex-row lg:items-baseline lg:gap-3" aria-hidden>
                <span className="text-4xl leading-none tracking-wide lg:text-2xl lg:tracking-[0.14em]">
                  <span ref={tempRef} className="tabular-nums">
                    98
                  </span>
                  °F
                </span>
                <span className="hidden text-2xl text-white/45 lg:inline">/</span>
                <span ref={statusRef} className="mt-1 text-base leading-none tracking-[0.16em] text-paper lg:mt-0 lg:text-2xl lg:tracking-[0.14em] lg:text-white">
                  AC off
                </span>
              </p>
            </div>

            {/* logo with the fan spinning in place */}
            <m.div
              style={{ y: logoY }}
              className="col-start-2 row-start-1 w-[min(38vw,20svh)] [@media(max-height:700px)]:w-[min(30vw,15svh)] lg:row-span-2 lg:w-full lg:max-w-[540px] lg:justify-self-end lg:[@media(max-height:700px)]:w-full"
            >
              <TiltCard max={6}>
                <div className="relative aspect-[1000/754]">
                  {/* soft dark halo instead of a CSS drop-shadow filter: cheaper to paint, and filters inflate the logo's paint size */}
                  <div aria-hidden className="absolute -inset-[18%] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(4 9 22 / 0.72), rgb(4 9 22 / 0.35) 60%, transparent)" }} />
                  <Image src="/brand/logo-base.png" alt="3-D Air logo" fill preload fetchPriority="high" sizes="(min-width: 1024px) 540px, 38vw" />
                  <div ref={fanRef} className="absolute aspect-square will-change-transform" style={FAN}>
                    <Image src="/brand/fan.png" alt="" fill loading="eager" sizes="(min-width: 1024px) 150px, 11vw" />
                  </div>
                </div>
              </TiltCard>
            </m.div>

            {/* headline, rating, actions */}
            <div className="col-span-2 row-start-2 lg:col-span-1">
              {/* One text block (line breaks, not block spans) so the whole headline is the largest paint. */}
              <h1 className="display rise whitespace-nowrap text-[clamp(3rem,15.4vw,4.6rem)] text-white lg:text-[clamp(4.5rem,min(8vw,13.2svh),8.75rem)]">
                Manvel&rsquo;s <br />
                <span className="bg-gradient-to-r from-sun via-amber to-heat bg-clip-text text-transparent">4.9-star</span> <br />
                heating and <br />
                air team.
              </h1>

              <div className="rise mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 [animation-delay:90ms] lg:mt-6">
                <Stars rating={site.rating} className="h-6 lg:h-7" />
                <span className="font-display text-3xl font-extrabold text-white lg:text-4xl">{site.rating}</span>
                <span className="text-lg text-paper lg:text-xl">
                  <span className="sr-only">{site.reviewCount}</span>
                  <span aria-hidden className="count-up font-semibold text-white" /> Google reviews
                </span>
              </div>

              <div className="rise mt-5 flex flex-col gap-3 [animation-delay:160ms] sm:flex-row lg:mt-8">
                <a href={site.phoneHref} className="btn btn-heat">
                  <PhoneIcon className="h-5 w-5" />
                  Call {site.phone}
                </a>
                <a href="#estimate" className="btn btn-line">
                  Get a free estimate
                </a>
              </div>

              <m.p style={{ opacity: hintOpacity }} className="mt-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-paper [@media(max-height:700px)]:hidden">
                <span className="nudge inline-flex">
                  <ArrowIcon className="h-4 w-4 rotate-90" />
                </span>
                Scroll to turn on the AC
              </m.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
