import { ArrowUpRight, Play } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SwissMediaFrame } from "@/components/ui/SwissMediaFrame";
import { Reveal } from "@/components/ui/Reveal";

export function ReelsSection() {
  return (
    <section
      id="reels"
      className="border-b border-[#D4D2CA] bg-[#F6F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="REELS & MOTION"
          title="Short-Form Content Archive"
          meta="9:16 VERTICAL EDITS"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {portfolioData.reels.map((reel, idx) => {
            const hasUrl = Boolean(reel.url && reel.url.trim().length > 0);

            return (
              <Reveal key={reel.index} delay={idx * 0.06} className="h-full">
                <article className="group flex h-full flex-col border border-[#D4D2CA] bg-[#F6F5F0] transition-colors duration-200 hover:border-[#111111] rounded-[1px]">
                  {/* Swiss Index Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#D4D2CA] bg-[#ECEAE3]/60 px-4 py-2.5 font-mono text-[10px] tracking-[0.1em] uppercase">
                    <span className="font-semibold text-[#111111] tabular-nums">
                      {reel.index}
                    </span>
                    <span className="border border-[#111111]/25 bg-[#F6F5F0] px-2 py-0.5 text-[#111111] rounded-[1px]">
                      {reel.platform}
                    </span>
                  </div>

                  {/* 9:16 Vertical Media Frame + Hover Play Badge */}
                  <div className="relative p-3 sm:p-4 pb-0">
                    <div className="relative">
                      <SwissMediaFrame
                        src={reel.coverSrc}
                        alt={reel.coverAlt}
                        aspectRatio="9/16"
                        indexLabel={reel.index}
                        placeholderTitle={reel.title}
                        videoPreviewSrc={reel.videoPreviewSrc}
                        showCornerTags={false}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center border border-[#111111] bg-[#F6F5F0]/92 text-[#111111] transition-colors duration-200 group-hover:bg-[#1B3B8C] group-hover:border-[#1B3B8C] group-hover:text-[#F6F5F0]"
                      >
                        <Play className="h-4 w-4 ml-0.5" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>

                  {/* Brief + Action */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] leading-snug text-[#111111]">
                        {reel.title}
                      </h3>
                      {reel.client && (
                        <p className="mt-1 font-mono text-[10px] tracking-[0.06em] text-[#1B3B8C]">
                          CLIENT: {reel.client}
                        </p>
                      )}
                      <p className="mt-2.5 text-sm leading-[1.6] text-[#575652]">
                        {reel.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#D4D2CA] pt-3.5">
                      {hasUrl ? (
                        <a
                          href={reel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex w-full min-h-[42px] items-center justify-between border border-[#111111] bg-[#F6F5F0] px-3.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase transition-colors hover:bg-[#1B3B8C] hover:border-[#1B3B8C] hover:text-[#F6F5F0] rounded-[1px]"
                        >
                          <span>Watch on {reel.platform}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <div className="inline-flex w-full min-h-[42px] items-center justify-between border border-[#D4D2CA] bg-[#ECEAE3]/60 px-3.5 font-mono text-[11px] tracking-[0.08em] text-[#575652] uppercase rounded-[1px]">
                          <span>Link Slot Ready</span>
                          <span aria-hidden="true">—</span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
