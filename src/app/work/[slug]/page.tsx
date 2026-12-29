import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/work/ProjectDetails";
import { projects } from "@/data/projects/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) return { title: "Project Not Found | Mentoroid" };

  return {
    title: `${project.title} | Mentoroid Case Study`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Mentoroid`,
      description: project.description,
      images: [project.coverImage],
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();

  return <ProjectCaseStudy project={project} />;
}
