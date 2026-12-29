import { notFound } from "next/navigation";

import {
  getServiceBySlug,
  getServiceSlugs,
} from "@/data/services/services";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceCapabilities from "@/components/services/ServiceCapabilities";
import ServiceApplications from "@/components/services/ServiceApplication";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceControls from "@/components/services/ServiceControls";
import ServiceWork from "@/components/services/ServiceWork";
import ServiceTechnologies from "@/components/services/ServiceTechnologies";

import ServiceFAQ from "@/components/services/ServiceFAQ";

import ServiceCTA from "@/components/services/ServiceCTA";


type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.name} | Mentoroid`,
    description: service.hero.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: Props) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      

      <main>
        <ServiceHero service={service} />

        <ServiceCapabilities service={service} />

        <ServiceApplications service={service} />

        <ServiceProcess service={service} />

        <ServiceControls service={service} />

        <ServiceWork service={service} />

        <ServiceTechnologies service={service} />

        <ServiceFAQ service={service} />

        <ServiceCTA service={service}/>
        
      </main>

    </>
  );
}