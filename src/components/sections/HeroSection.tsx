import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SwissMediaFrame } from "@/components/ui/SwissMediaFrame";
import { LiveWibClock } from "@/components/ui/LiveWibClock";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  const { personal } = portfolioData;

  return (
    <section id="top" className="border-b border-[#D4D2CA] bg-[#F6F5F0]">
      {/* Top Metadata Strip */}
      <div className="border-b border-[#D4D2CA]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-3 divide-x divide-[#D4D2CA] font-mono text-[10px] sm:text-[11px] tracking-[0.1em] uppercase text-[#575652]">
          <div className="px-4 py-2.5 sm:px-6 lg:px-10 text-[#111111] font-medium">
            INDEX 001
          </div>
          <div className="flex items-center justify-end sm:justify-center gap-2 px-4 py-2.5 sm:px-6">
            <span>{personal.locationLabel}</span>
            <span className="hidden md:inline text-[#D4D2CA]" aria-hidden="true">
              /
            </span>
            <LiveWibClock className="hidden md:inline text-[#111111]" />
          </div>
          <div className="col-span-2 sm:col-span-1 border-t sm:border-t-0 border-[#D4D2CA] px-4 py-2.5 sm:px-6 lg:px-10 sm:text-right">
            DIGITAL BUSINESS × VISUAL CRAFT
          </div>
        </div>
      </div>

      {/* Main 12-Column Asymmetric Split */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#D4D2CA]">
          {/* Left 7 Columns: Oversized Typography + CTAs */}
          <div className="flex flex-col justify-between py-12 sm:py-16 lg:col-span-7 lg:py-20 lg:pr-12">
            <Reveal>
              <p className="mb-6 font-mono text-[11px] tracking-[0.1em] text-[#1B3B8C] uppercase">
                {personal.role}
              </p>
              <h1 className="text-[clamp(2.65rem,6vw,5.4rem)] font-bold tracking-[-0.04em] leading-[0.95] text-[#111111] uppercase">
                {personal.heroHeadline}
              </h1>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 lg:mt-14 max-w-[54ch]">
              <p className="text-base sm:text-lg leading-[1.6] text-[#575652]">
                {personal.heroStatement}
              </p>

              <p className="mt-3 font-mono text-[11px] tracking-[0.06em] text-[#111111] uppercase">
                {personal.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#work"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#1B3B8C] bg-[#1B3B8C] px-6 font-mono text-xs font-medium tracking-[0.08em] text-[#F6F5F0] uppercase transition-colors duration-200 hover:bg-[#F6F5F0] hover:text-[#1B3B8C] rounded-[1px]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#111111] bg-transparent px-6 font-mono text-xs font-medium tracking-[0.08em] text-[#111111] uppercase transition-colors duration-200 hover:bg-[#111111] hover:text-[#F6F5F0] rounded-[1px]"
                >
                  Let&apos;s Collaborate
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right 5 Columns: Framed Portrait 3:4 */}
          <div className="pb-12 lg:col-span-5 lg:py-12 lg:pl-10 flex flex-col justify-center">
            <Reveal delay={0.12}>
              <figure>
                <SwissMediaFrame
                  src={personal.portrait.src}
                  alt={personal.portrait.alt}
                  aspectRatio="3/4"
                  indexLabel={personal.portrait.indexLabel}
                  placeholderTitle="Fatimah Azzahra — Studio Portrait (Navy Pinstripe Blazer)"
                  priority={true}
                />
                <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#575652]">
                  <span>{personal.fullName}</span>
                  <span>POLIJE &apos;24—&apos;28</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom Hybrid Discipline Strip: 4 cols desktop / 2x2 mobile */}
      <div className="border-t border-[#D4D2CA] bg-[#ECEAE3]/60">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
          {personal.disciplines.map((item, idx) => (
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
    </section>
  );
}
