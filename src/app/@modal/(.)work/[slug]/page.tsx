import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/portfolio";
import { CaseStudyDrawer } from "@/components/work/CaseStudyDrawer";
import { CaseStudyArticle } from "@/components/work/CaseStudyArticle";

export default async function InterceptedCaseStudyPage({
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
    <CaseStudyDrawer slug={project.slug} title={project.shortTitle}>
      <CaseStudyArticle project={project} isModal={true} />
    </CaseStudyDrawer>
  );
}
