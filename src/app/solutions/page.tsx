import type { Metadata } from "next";
import SolutionsPage from "@/components/solutions/SolutionPages";

export const metadata: Metadata = {
  title: "AI Solutions for Business | Mentroid",
  description:
    "Explore Mentroid's AI solutions for customer support, sales, business automation, knowledge management, recommendations and custom AI platforms.",
};

export default function Page() {
  return <SolutionsPage />;
}