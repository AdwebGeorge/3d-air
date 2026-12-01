"use client";

import * as m from "framer-motion/m";

export const AIR_EASE = [0.22, 1, 0.36, 1] as const;

/** Content drifts up into place once, the first time it scrolls into view. */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: AIR_EASE, delay }}
    >
      {children}
    </m.div>
  );
}
