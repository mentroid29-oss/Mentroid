import type { Metadata } from "next";

import IndustriesPage from "@/components/industries/IndustryPage";

export const metadata: Metadata = {
  title: "Industries | AI Solutions for Real Business",
  description:
    "Mentroid builds AI, machine learning, automation and software solutions for startups, education, agriculture, healthcare, finance, retail and professional services.",
};

export default function IndustriesRoute() {
  return <IndustriesPage />;
}