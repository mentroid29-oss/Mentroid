import type { Metadata } from "next";

import ServicesPage from "@/components/services/ServicesPages";

export const metadata: Metadata = {
  title: "AI & Software Development Services | Mentroid",
  description:
    "Mentroid builds AI systems, intelligent automation, custom chatbots, ML models, AI SaaS products and modern web software for growing businesses.",
};

export default function ServicesRoute() {
  return <ServicesPage />;
}