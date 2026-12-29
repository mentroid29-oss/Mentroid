import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { industries } from "@/data/industries/industries";
import IndustryHero from "@/components/industries/IndustryHero";
import IndustryOpening from "@/components/industries/IndustryOpening";
// import IndustryChallenge from "@/components/industries/IndustryChallenges";
import IndustryApproach from "@/components/industries/IndustryApproach";
import IndustryApplications from "@/components/industries/IndustryApplications";
import IndustryProject from "@/components/industries/IndustryProject";
import IndustryFAQ from "@/components/industries/IndustryFAQ";
import IndustryCTA from "@/components/industries/IndustryCTA";





type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return Object.keys(industries).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = industries[slug];

  if (!data) {
    return {};
  }

  return {
    title: `${data.name} | Mentoroid`,
    description: data.intro,
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;

  const data = industries[slug];

  if (!data) {
    notFound();
  }

  return (
    <main className="bg-[#FBFBFB] text-[#202020]">
     <IndustryHero data={data} />

<IndustryOpening data={data} />

{/* <IndustryChallenge data={data} /> */}

<IndustryApproach data={data} />

<IndustryApplications data={data} />

{data.project && <IndustryProject data={data} />}

<IndustryFAQ data={data} />
<IndustryCTA data={data} />
    </main>
  );
}