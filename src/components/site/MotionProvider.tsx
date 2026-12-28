"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

/** Loads only the parts of Motion the site uses and follows the visitor's reduced-motion setting. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 380, damping: 17 }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

/** Lifts when the OrderButton around it is hovered, and dips when it is pressed. */
export function HoverPop({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <m.span
      className={className}
      variants={{ rest: { y: 0, rotate: 0, scale: 1 }, hover: { y: -9, rotate: -5, scale: 1.07 }, tap: { y: 0, rotate: 0, scale: 0.94 } }}
    >
      {children}
    </m.span>
  );
}
