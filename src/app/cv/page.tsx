import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintButton } from "@/app/cv/PrintButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `Printable Swiss Minimalist CV for ${portfolioData.personal.fullName}.`,
};

export default function CvPage() {
  const { personal, about, capabilities, projects } = portfolioData;

  return (
    <div className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 md:py-16">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4D2CA] pb-4">
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#575652] hover:text-[#111111]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.06em] text-[#575652]">
            Drop CV-Fatimah-Azzahra.pdf in public/assets/ to override
          </span>
          <PrintButton />
        </div>
      </div>

      <article className="border border-[#111111] bg-[#F6F5F0] p-6 sm:p-10 md:p-12">
        <header className="border-b border-[#111111] pb-6">
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#1B3B8C]">
            CURRICULUM VITAE {personal.indexYear}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-[#111111]">
            {personal.fullName}
          </h1>
          <p className="mt-1.5 text-base font-medium text-[#575652]">
            {personal.role}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-[#111111]">
            <span>{personal.city}, {personal.region}, {personal.country}</span>
            <span>{personal.email}</span>
            <span>{personal.linkedinHandle}</span>
          </div>
        </header>

        <section className="border-b border-[#D4D2CA] py-6">
          <h2 className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#111111]">
            01 / PROFILE
          </h2>
          <p className="mt-3 text-sm leading-[1.7] text-[#575652]">
            {about.paragraphs[0]}
          </p>
        </section>

        <section className="border-b border-[#D4D2CA] py-6">
          <h2 className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#111111]">
            02 / EDUCATION
          </h2>
          <ul className="mt-3 divide-y divide-[#D4D2CA]">
            {about.education.map((edu) => (
              <li
                key={edu.institution}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-2.5 text-sm"
              >
                <div>
                  <span className="font-semibold text-[#111111]">
                    {edu.institution}
                  </span>
                  <span className="text-[#575652]"> — {edu.program}</span>
                </div>
                <span className="font-mono text-xs text-[#1B3B8C] tabular-nums">
                  {edu.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-b border-[#D4D2CA] py-6">
          <h2 className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#111111]">
            03 / CAPABILITIES &amp; TOOLS
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {capabilities.map((cap) => (
              <div key={cap.index}>
                <p className="text-sm font-semibold text-[#111111]">
                  {cap.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#575652]">
                  {cap.deliverables.join(" · ")}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-[#D4D2CA] pt-3 text-xs text-[#575652] space-y-1">
            {about.tools.map((group) => (
              <p key={group.category}>
                <span className="font-mono font-medium text-[#111111]">
                  {group.category}:
                </span>{" "}
                {group.items.join(" · ")}
              </p>
            ))}
          </div>
        </section>

        <section className="pt-6">
          <h2 className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#111111]">
            04 / SELECTED PROJECTS
          </h2>
          <ul className="mt-3 divide-y divide-[#D4D2CA]">
            {projects.map((project) => (
              <li key={project.slug} className="py-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[#111111]">
                    {project.index} — {project.title}
                  </span>
                  <span className="font-mono text-xs text-[#575652] tabular-nums">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#575652]">
                  {project.businessValueHighlight}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
