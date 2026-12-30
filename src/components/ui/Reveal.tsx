"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const SWISS_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: SWISS_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
  tone?: "hairline" | "ink" | "cobalt";
}

export function HairlineRule({
  className = "",
  delay = 0,
  tone = "hairline",
}: HairlineRuleProps) {
  const prefersReduced = useReducedMotion();
  const toneClass =
    tone === "ink"
      ? "bg-[#111111]"
      : tone === "cobalt"
        ? "bg-[#1B3B8C]"
        : "bg-[#D4D2CA]";

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full ${toneClass} ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${toneClass} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: SWISS_EASE }}
    />
  );
}
