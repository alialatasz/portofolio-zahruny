"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

interface DisciplineItem {
  index: string;
  label: string;
}

interface DisciplineMarqueeProps {
  items: DisciplineItem[];
}

function wrap(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export function DisciplineMarquee({ items }: DisciplineMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });

  // Always drifts smoothly from right to left; scroll adds subtle extra momentum
  const velocityBoost = useTransform(smoothVelocity, [-1500, 0, 1500], [6, 0, 6]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const baseSpeedRef = useRef(2.2); // percent per second (slow, calm Swiss pace)

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const clampedDelta = Math.min(delta, 50) / 1000;
    const moveBy = -(baseSpeedRef.current + velocityBoost.get()) * clampedDelta;
    baseX.set(baseX.get() + moveBy);
  });

  // Accessible static fallback for users who prefer reduced motion
  if (prefersReduced) {
    return (
      <div className="border-t border-[#D4D2CA] bg-[#ECEAE3]/60">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
          {items.map((item, idx) => (
            <div
              key={item.index}
              className={`flex items-center justify-between gap-2 px-4 py-3.5 sm:px-6 lg:px-10 font-mono text-[10px] sm:text-[11px] tracking-[0.09em] uppercase text-[#111111] ${
                idx % 2 === 1 ? "border-l border-[#D4D2CA]" : ""
              } ${
                idx >= 2 ? "border-t border-[#D4D2CA] md:border-t-0" : ""
              } ${
                idx > 0 ? "md:border-l md:border-[#D4D2CA]" : ""
              }`}
            >
              <span className="truncate font-medium">{item.label}</span>
              <span className="shrink-0 text-[#575652] tabular-nums">
                {item.index}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden border-t border-[#D4D2CA] bg-[#ECEAE3]/60"
      aria-label="Core disciplines"
    >
      <motion.div
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className="flex shrink-0 items-stretch"
          >
            {items.map((item) => (
              <div
                key={`${copyIndex}-${item.index}`}
                className="flex w-[72vw] sm:w-[42vw] lg:w-[25vw] min-w-[260px] shrink-0 items-center justify-between gap-6 border-r border-[#D4D2CA] px-6 py-3.5 sm:px-8 lg:px-10 font-mono text-[10px] sm:text-[11px] tracking-[0.09em] uppercase text-[#111111]"
              >
                <span className="whitespace-nowrap font-medium">
                  {item.label}
                </span>
                <span className="shrink-0 text-[#575652] tabular-nums">
                  {item.index}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
