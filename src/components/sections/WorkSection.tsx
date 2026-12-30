import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SwissMediaFrame } from "@/components/ui/SwissMediaFrame";
import { Reveal } from "@/components/ui/Reveal";

export function WorkSection() {
  const [flagship, ...secondaryProjects] = portfolioData.projects;

  return (
    <section
      id="work"
      className="border-b border-[#D4D2CA] bg-[#F6F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="03"
          eyebrow="CASE STUDIES"
          title="Selected Works"
          meta={`${String(portfolioData.projects.length).padStart(2, "0")} INDEXED PROJECTS`}
        />

        {/* Flagship 12-Column Feature Project (01 — DOA Coffee Packaging) */}
        {flagship && (
          <Reveal>
            <article className="group border-t border-b border-[#111111] py-8 sm:py-12">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.08em] uppercase text-[#575652]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-[#111111] tabular-nums">
                    {flagship.index}
                  </span>
                  <span className="border border-[#C84B24] px-2 py-0.5 text-[10px] font-medium text-[#C84B24] rounded-[1px]">
                    FLAGSHIP
                  </span>
                  <span>{flagship.category}</span>
                </div>
                <span className="tabular-nums text-[#111111]">{flagship.year}</span>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
                {/* 7-col Showcase Frame */}
                <div className="lg:col-span-7">
                  <Link
                    href={`/work/${flagship.slug}`}
                    scroll={false}
                    className="block"
                    aria-label={`Read case study: ${flagship.title}`}
                  >
                    <SwissMediaFrame
                      src={flagship.coverImage.src}
                      alt={flagship.coverImage.alt}
                      aspectRatio="4/3"
                      indexLabel={flagship.coverImage.indexLabel}
                      placeholderTitle={flagship.title}
                    />
                  </Link>
                </div>

                {/* 5-col Narrative, 8-Roast SKU Strip, & CTA */}
                <div className="flex h-full flex-col justify-between lg:col-span-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111111]">
                      <Link
                        href={`/work/${flagship.slug}`}
                        scroll={false}
                        className="transition-colors hover:text-[#1B3B8C]"
                      >
                        {flagship.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-base font-medium text-[#1B3B8C]">
                      {flagship.tagline}
                    </p>

                    <p className="mt-4 text-sm sm:text-[15px] leading-[1.68] text-[#575652]">
                      {flagship.summary}
                    </p>

                    {/* 8-Roast Modular Color Taxonomy */}
                    {flagship.skuMatrix && (
                      <div className="mt-6 border-t border-[#D4D2CA] pt-4">
                        <p className="mb-2.5 font-mono text-[10px] tracking-[0.1em] text-[#575652] uppercase">
                          08 COLOR-CODED ROAST HANG-TAGS
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {flagship.skuMatrix.map((sku) => (
                            <span
                              key={sku.index}
                              className="inline-flex items-center gap-1.5 border border-[#D4D2CA] bg-[#ECEAE3]/60 px-2 py-1 font-mono text-[10px] text-[#111111] rounded-[1px]"
                            >
                              <span
                                className="h-2 w-2 shrink-0"
                                style={{ backgroundColor: sku.tagColor }}
                                aria-hidden="true"
                              />
                              {sku.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Business Value Callout */}
                    <div className="mt-6 border-l-2 border-[#1B3B8C] bg-[#ECEAE3]/70 px-4 py-3">
                      <p className="font-mono text-[10px] tracking-[0.1em] text-[#1B3B8C] uppercase">
                        BUSINESS VALUE
                      </p>
                      <p className="mt-1 text-xs sm:text-[13px] leading-[1.55] text-[#111111]">
                        {flagship.businessValueHighlight}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#D4D2CA] pt-4">
                    <span className="font-mono text-[10px] tracking-[0.08em] text-[#575652] uppercase">
                      {flagship.client}
                    </span>
                    <Link
                      href={`/work/${flagship.slug}`}
                      scroll={false}
                      className="group/link inline-flex min-h-[40px] items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-[#111111] uppercase transition-colors hover:text-[#1B3B8C]"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Asymmetric Swiss Rows (02 & 03) */}
        <div className="divide-y divide-[#D4D2CA] border-b border-[#D4D2CA]">
          {secondaryProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <article className="group grid grid-cols-1 gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-8 items-start transition-colors hover:bg-[#ECEAE3]/35 lg:-mx-4 lg:px-4">
                {/* 3 cols: Index, Year, Tags */}
                <div className="lg:col-span-3 flex flex-col justify-between gap-4">
                  <div className="flex items-baseline justify-between lg:flex-col lg:gap-2">
                    <span className="font-mono text-2xl font-semibold text-[#111111] tabular-nums">
                      {project.index}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.08em] text-[#575652] uppercase tabular-nums">
                      {project.year}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#D4D2CA] bg-[#F6F5F0] px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[#575652] uppercase rounded-[1px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4 cols: Title, Summary, CTA */}
                <div className="lg:col-span-4 flex h-full flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#111111]">
                      <Link
                        href={`/work/${project.slug}`}
                        scroll={false}
                        className="transition-colors hover:text-[#1B3B8C]"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm font-medium text-[#1B3B8C]">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-[1.65] text-[#575652]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/work/${project.slug}`}
                      scroll={false}
                      className="group/link inline-flex min-h-[40px] items-center gap-2 border-b border-[#111111] pb-0.5 font-mono text-xs font-medium tracking-[0.08em] text-[#111111] uppercase transition-colors hover:border-[#1B3B8C] hover:text-[#1B3B8C]"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                {/* 5 cols: 4:3 Showcase Frame */}
                <div className="lg:col-span-5">
                  <Link
                    href={`/work/${project.slug}`}
                    scroll={false}
                    className="block"
                    aria-label={`Read case study: ${project.title}`}
                  >
                    <SwissMediaFrame
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      aspectRatio="4/3"
                      indexLabel={project.coverImage.indexLabel}
                      placeholderTitle={project.shortTitle}
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
