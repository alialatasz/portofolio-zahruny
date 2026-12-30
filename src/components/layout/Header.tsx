"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { CvButton } from "@/components/ui/CvButton";
import { SWISS_EASE } from "@/components/ui/Reveal";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const navItems = [
    { index: "01", label: "About", href: "/#about" },
    { index: "02", label: "Capabilities", href: "/#capabilities" },
    { index: "03", label: "Work", href: "/#work" },
    { index: "04", label: "Reels", href: "/#reels" },
    ...(portfolioData.showTestimonials && portfolioData.testimonials.length > 0
      ? [{ index: "05", label: "Words", href: "/#testimonials" }]
      : []),
    {
      index:
        portfolioData.showTestimonials && portfolioData.testimonials.length > 0
          ? "06"
          : "05",
      label: "Contact",
      href: "/#contact",
    },
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="site-masthead sticky top-0 z-40 border-b border-[#D4D2CA] bg-[#F6F5F0]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Mark */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-baseline gap-1.5 font-mono text-xs sm:text-[13px] font-semibold tracking-[0.06em] text-[#111111] uppercase whitespace-nowrap hover:text-[#1B3B8C] transition-colors"
        >
          <span>{portfolioData.personal.brandMark}</span>
          <span className="font-normal text-[#575652] tabular-nums">
            {portfolioData.personal.indexYear}
          </span>
        </Link>

        {/* Center: Numbered Desktop Anchor Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1.5 font-mono text-[11px] tracking-[0.06em] text-[#575652] uppercase transition-colors hover:text-[#111111] whitespace-nowrap"
            >
              <span className="text-[#1B3B8C] font-medium tabular-nums">
                {item.index}
              </span>
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#C84B24]">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Right: Status Indicator + CV Button + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
          <Link
            href="/#contact"
            className="hidden xl:inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-[#111111] uppercase whitespace-nowrap"
            title={portfolioData.personal.availabilityLabel}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C84B24] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C84B24]" />
            </span>
            <span>{portfolioData.personal.availabilityShort}</span>
          </Link>

          <CvButton
            cvPath={portfolioData.personal.cvPath}
            label="CV.PDF"
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-index-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#111111] bg-[#F6F5F0] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F6F5F0] lg:hidden cursor-pointer rounded-[1px]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Swiss Index Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-index-menu"
            aria-label="Mobile"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: SWISS_EASE }}
            className="overflow-hidden border-t border-[#D4D2CA] bg-[#F6F5F0] lg:hidden"
          >
            <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
              <div className="mb-3 flex items-center justify-between border-b border-[#D4D2CA] pb-2.5 font-mono text-[10px] tracking-[0.1em] text-[#575652] uppercase">
                <span>INDEX NAVIGATION</span>
                <span className="inline-flex items-center gap-1.5 text-[#111111]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C84B24]" aria-hidden="true" />
                  {portfolioData.personal.availabilityShort}
                </span>
              </div>

              <ul className="divide-y divide-[#D4D2CA]">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[48px] items-center justify-between py-2 text-base font-medium text-[#111111] transition-colors hover:text-[#1B3B8C]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#1B3B8C] tabular-nums">
                        {item.index}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-[#D4D2CA] pt-4">
                <span className="font-mono text-[10px] tracking-[0.08em] text-[#575652] uppercase">
                  {portfolioData.personal.locationLabel}
                </span>
                <CvButton cvPath={portfolioData.personal.cvPath} label="CV.PDF" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
