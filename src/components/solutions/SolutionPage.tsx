"use client";

import type { SolutionData } from "@/data/solutions/solutions";
import SolutionHero from "./SolutionHero";
import SolutionOverview from "./SolutionOverview";
import SolutionJourney from "./SolutionJourney";
import SolutionImplementation from "./SolutionImplementation";
import SolutionFAQ from "./SolutionFAQ";
import SolutionCTA from "./SolutionCta";
import SolutionUseCases from "./SolutionUseCases";


type Props = {
  solution: SolutionData;
};

export default function SolutionPage({
  solution,
}: Props) {
  return (
    <main className="overflow-hidden">
      <SolutionHero solution={solution} />

      <SolutionOverview solution={solution} />

    
      <SolutionUseCases solution={solution}/>
     

      <SolutionJourney solution={solution} />

    
      <SolutionImplementation solution={solution} />

      <SolutionFAQ solution={solution} />

      <SolutionCTA solution={solution}  />
      
    </main>
  );
}