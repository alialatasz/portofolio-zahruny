import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, portfolioData } from "@/data/portfolio";
import { CaseStudyArticle } from "@/components/work/CaseStudyArticle";

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${portfolioData.personal.displayName}`,
      description: project.tagline,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1200px] border-x border-[#D4D2CA] bg-[#F6F5F0]">
      <div className="flex items-center justify-between border-b border-[#D4D2CA] px-5 py-3.5 sm:px-8 lg:px-12">
        <Link
          href="/#work"
          className="group inline-flex min-h-[36px] items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#575652] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>Back to Selected Works</span>
        </Link>
        <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
          {portfolioData.personal.displayName} / {project.year}
        </span>
      </div>

      <CaseStudyArticle project={project} isModal={false} />
    </div>
  );
}
