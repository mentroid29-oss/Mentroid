import type { Metadata } from "next";
import {
  getSolutionBySlug,
  solutions,
} from "@/data/solutions/solutions";

import SolutionPage from "@/components/solutions/SolutionPage";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({
    slug: solution.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return {
      title: "Solution | Mentoroid",
    };
  }

  return {
    title: solution.seo.title,
    description: solution.seo.description,
  };
}

export default async function SolutionSlugPage({
  params,
}: Props) {
  const { slug } = await params;

  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return null;
  }

  return <SolutionPage solution={solution} />;
}