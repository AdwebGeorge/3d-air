"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

const loadFeatures = () => import("./motion-features").then((m) => m.default);

/**
 * Framer Motion setup for the whole site:
 * - features load lazily (smaller first bundle),
 * - `reducedMotion="user"` drops transform animations for visitors who ask for less motion.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
