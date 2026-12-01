"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { services } from "@/lib/site";

/** Same height as the real section, so nothing shifts when the interactive version mounts. */
function Shell() {
  return (
    <section className="h-[370svh] bg-ink-950" aria-label="Our services">
      <ul className="sr-only">
        {services.map((s) => (
          <li key={s.key}>
            {s.name}: {s.short}
          </li>
        ))}
      </ul>
    </section>
  );
}

const HouseCutaway = dynamic(() => import("./HouseCutaway"), { ssr: false, loading: Shell });

/** Below the fold: the cutaway's code is only fetched once the visitor scrolls near it. */
export default function LazyHouse() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "1400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref}>{near ? <HouseCutaway /> : <Shell />}</div>;
}
