import { notFound } from "next/navigation";

import {
  getExpertiseBySlug,
  getExpertiseSlugs,
} from "@/data/expertise/expertise";

import ExpertiseHero from "@/components/expertise/ExpertiseHero";
import ExpertiseOverview from "@/components/expertise/ExpertiseOverview";
import ExpertiseCapabilities from "@/components/expertise/ExpertiseCapabilities";

import ExpertiseTechnologies from "@/components/expertise/ExpertiseTechnologies";
// import ExpertiseUseCases from "@/components/expertise/ExpertiseUseCases";

import ExpertiseFAQ from "@/components/expertise/ExpertiseFAQ";
import ExpertiseCTA from "@/components/expertise/ExpertiseCTA";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getExpertiseSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const expertise = getExpertiseBySlug(slug);

  if (!expertise) {
    return {};
  }

  return {
    title: `${expertise.shortTitle} | Mentoroid`,
    description: expertise.description,
  };
}

export default async function ExpertiseDetailPage({ params }: Props) {
  const { slug } = await params;

  const expertise = getExpertiseBySlug(slug);

  if (!expertise) {
    notFound();
  }

  return (
    <>
      <main>
        <ExpertiseHero expertise={expertise} />

        <ExpertiseTechnologies expertise={expertise} />
        <ExpertiseOverview expertise={expertise} />

        <ExpertiseCapabilities expertise={expertise} />

        <ExpertiseFAQ expertise={expertise} />

        <ExpertiseCTA expertise={expertise} />
      </main>
    </>
  );
}
