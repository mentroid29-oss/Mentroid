import FAQ from "@/components/work/FAQ";
import SelectedProjects from "@/components/work/SelectedProject";
import WorkCta from "@/components/work/WorkCta";
import WorkHero from "@/components/work/WorkHero";



export const metadata = {
  title: "Selected AI and Software Projects | Mentoroid",
  description:
    "Explore Mentoroid portfolio projects in education, agriculture, signal analysis and visual assistance, with clear project context and status.",
};

export default function WorkPage() {
  return (
    <main className="bg-white text-[#202020]">
      <WorkHero />
    
      <SelectedProjects/>
     <FAQ/>
     <WorkCta/> 
    </main>
  );
}