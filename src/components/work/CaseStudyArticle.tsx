import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getAdjacentProjects,
  type CaseStudyProject,
} from "@/data/portfolio";
import { SwissMediaFrame } from "@/components/ui/SwissMediaFrame";

interface CaseStudyArticleProps {
  project: CaseStudyProject;
  isModal?: boolean;
}

export function CaseStudyArticle({
  project,
  isModal = false,
}: CaseStudyArticleProps) {
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article className="bg-[#F6F5F0] text-[#111111]">
      {/* Hero Header */}
      <div className="border-b border-[#D4D2CA] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.1em] uppercase text-[#575652]">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-[#111111] tabular-nums">
              CASE STUDY {project.index}
            </span>
            {project.featured && (
              <span className="border border-[#C84B24] px-2 py-0.5 text-[10px] font-medium text-[#C84B24] rounded-[1px]">
                FLAGSHIP
              </span>
            )}
          </div>
          <span className="tabular-nums text-[#111111]">{project.year}</span>
        </div>

        <h1 className="max-w-[20ch] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] leading-[1.02] text-[#111111]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[60ch] text-base sm:text-lg font-medium text-[#1B3B8C]">
          {project.tagline}
        </p>

        {/* Metadata Ledger Grid */}
        <dl className="mt-8 grid grid-cols-2 border-t border-b border-[#111111] sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-[#D4D2CA]">
          <div className="p-3.5 sm:p-4 pl-0">
            <dt className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
              CLIENT
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {project.client}
            </dd>
          </div>
          <div className="p-3.5 sm:p-4">
            <dt className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
              ROLE
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {project.role}
            </dd>
          </div>
          <div className="p-3.5 sm:p-4 pl-0 sm:pl-4">
            <dt className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
              CATEGORY
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {project.tags[0]}
            </dd>
          </div>
          <div className="p-3.5 sm:p-4">
            <dt className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
              TOOLS
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#111111]">
              {project.tools.join(", ")}
            </dd>
          </div>
        </dl>

        {/* Hero Cover Showcase */}
        <figure className="mt-8">
          <SwissMediaFrame
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            aspectRatio={project.coverImage.aspectRatio}
            indexLabel={project.coverImage.indexLabel}
            placeholderTitle={project.title}
            priority={!isModal}
          />
          <figcaption className="mt-2.5 font-mono text-[10px] tracking-[0.06em] text-[#575652] uppercase">
            {project.coverImage.caption}
          </figcaption>
        </figure>
      </div>

      {/* 01 / THE CHALLENGE */}
      <section className="grid grid-cols-1 gap-6 border-b border-[#D4D2CA] px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#C84B24] uppercase">
            01 / THE CHALLENGE
          </p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111]">
            {project.challenge.heading}
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#575652] max-w-[65ch]">
            {project.challenge.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / STRATEGY & VISUAL DIRECTION */}
      <section className="grid grid-cols-1 gap-6 border-b border-[#D4D2CA] px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#1B3B8C] uppercase">
            02 / STRATEGY &amp; VISUAL DIRECTION
          </p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111]">
            {project.strategy.heading}
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#575652] max-w-[65ch]">
            {project.strategy.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <ul className="mt-6 divide-y divide-[#D4D2CA] border-t border-b border-[#D4D2CA]">
            {project.strategy.points.map((point, idx) => (
              <li key={idx} className="flex gap-3 py-3 text-sm text-[#111111]">
                <span className="font-mono text-xs text-[#1B3B8C] tabular-nums shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* 8-Roast SKU Matrix (DOA Coffee Packaging) */}
          {project.skuMatrix && (
            <div className="mt-8">
              <p className="mb-3 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-[#111111]">
                8-ROAST MODULAR HANG-TAG MATRIX
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.skuMatrix.map((sku) => (
                  <div
                    key={sku.index}
                    className="flex items-start gap-3 border border-[#D4D2CA] bg-[#ECEAE3]/50 p-3 rounded-[1px]"
                  >
                    <span
                      className="mt-1 h-4 w-4 shrink-0 border border-[#111111]/15"
                      style={{ backgroundColor: sku.tagColor }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#111111]">
                        {sku.index} — {sku.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#575652]">{sku.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 03 / EXECUTION & GALLERY */}
      <section className="border-b border-[#D4D2CA] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase">
            03 / EXECUTION &amp; GALLERY
          </p>
          <p className="font-mono text-[10px] tracking-[0.08em] text-[#575652] uppercase">
            DELIVERABLES: {project.deliverables.length}
          </p>
        </div>

        <ul className="mb-8 flex flex-wrap gap-1.5">
          {project.deliverables.map((item) => (
            <li
              key={item}
              className="border border-[#D4D2CA] bg-[#ECEAE3]/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-[#111111] uppercase rounded-[1px]"
            >
              {item}
            </li>
          ))}
        </ul>

        <div
          className={`grid grid-cols-1 gap-6 ${
            project.gallery.length > 1 ? "md:grid-cols-2" : "max-w-xl"
          }`}
        >
          {project.gallery.map((item) => (
            <figure key={item.indexLabel}>
              <SwissMediaFrame
                src={item.src}
                alt={item.alt}
                aspectRatio={item.aspectRatio}
                indexLabel={item.indexLabel}
                placeholderTitle={item.caption}
              />
              <figcaption className="mt-2 font-mono text-[10px] leading-relaxed tracking-[0.05em] text-[#575652] uppercase">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 04 / OUTCOME & BUSINESS VALUE */}
      <section className="grid grid-cols-1 gap-6 border-b border-[#111111] bg-[#ECEAE3]/45 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-14">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#1B3B8C] uppercase">
            04 / OUTCOME &amp; BUSINESS VALUE
          </p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111]">
            {project.outcome.heading}
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#575652] max-w-[65ch]">
            {project.outcome.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px border border-[#D4D2CA] bg-[#D4D2CA] sm:grid-cols-4">
            {project.outcome.metrics.map((metric) => (
              <div key={metric.label} className="bg-[#F6F5F0] p-4">
                <dt className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#575652]">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-semibold text-[#111111]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Next / Prev Case Study Footer */}
      {!isModal && (
        <nav
          aria-label="Case study pagination"
          className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#D4D2CA] px-5 sm:px-8 lg:px-12"
        >
          <div className="py-6 sm:pr-6">
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className="group inline-flex flex-col gap-1"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[#575652] uppercase">
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  Previous Case Study
                </span>
                <span className="text-base font-semibold text-[#111111] group-hover:text-[#1B3B8C] transition-colors">
                  {prev.index} — {prev.shortTitle}
                </span>
              </Link>
            ) : (
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-[#111111] uppercase hover:text-[#1B3B8C]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Back to Selected Works
              </Link>
            )}
          </div>

          <div className="py-6 sm:pl-6 sm:text-right">
            {next && (
              <Link
                href={`/work/${next.slug}`}
                className="group inline-flex flex-col sm:items-end gap-1"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[#575652] uppercase">
                  Next Case Study
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-base font-semibold text-[#111111] group-hover:text-[#1B3B8C] transition-colors">
                  {next.index} — {next.shortTitle}
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
