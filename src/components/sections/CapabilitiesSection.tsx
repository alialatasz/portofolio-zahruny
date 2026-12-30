import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-b border-[#D4D2CA] bg-[#F6F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="WHAT I DO"
          title="Three Strategic Pillars"
          meta="6 CORE SKILLS CONSOLIDATED"
        />

        <div className="grid grid-cols-1 border-t border-b border-[#D4D2CA] md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-[#D4D2CA]">
          {portfolioData.capabilities.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col justify-between bg-[#F6F5F0] p-6 sm:p-8 transition-colors duration-200 hover:bg-[#ECEAE3]/70">
                {/* Swiss Cobalt top border indicator on hover */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-[#1B3B8C] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <div>
                  <div className="mb-8 flex items-baseline justify-between gap-3">
                    <span className="font-mono text-sm font-semibold text-[#1B3B8C] tabular-nums">
                      {pillar.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.08em] text-[#575652] uppercase text-right">
                      {pillar.combines}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#111111]">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.68] text-[#575652]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D4D2CA]">
                  <p className="mb-3 font-mono text-[10px] tracking-[0.1em] text-[#575652] uppercase">
                    DELIVERABLES
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {pillar.deliverables.map((tag) => (
                      <li
                        key={tag}
                        className="border border-[#D4D2CA] bg-[#F6F5F0] px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-[#111111] uppercase rounded-[1px]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
