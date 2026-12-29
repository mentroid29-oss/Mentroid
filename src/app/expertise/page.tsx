import type { Metadata } from "next";

import ExpertisePage from "@/components/expertise/ExpertisePage";

export const metadata: Metadata = {
  title: "AI & Machine Learning Expertise | Mentroid",
  description:
    "Explore Mentroid's expertise across Generative AI, AI Agents, RAG Systems, Machine Learning, Deep Learning, Computer Vision, Predictive Analytics and Workflow Automation.",
};

export default function ExpertiseRoute() {
  return <ExpertisePage />;
}