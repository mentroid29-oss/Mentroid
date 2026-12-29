"use client";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Database,
  GitBranch,
  MessageSquare,
  Sparkles,
  Workflow,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  solutions,
  type SolutionData,
} from "@/data/solutions/solutions";
import Partners from "../sections/Partners";

gsap.registerPlugin(ScrollTrigger);

const capabilityTabs = [
  {
    id: "agents",
    label: "AI Agents",
    title: "AI agents that can understand, reason and act.",
    description:
      "Build intelligent workflows that can interpret requests, use business context and complete defined actions while keeping people in control.",
    icon: Bot,
  },
  {
    id: "rag",
    label: "RAG Systems",
    title: "Answers grounded in the information your business trusts.",
    description:
      "Connect AI experiences to approved business knowledge, documents and data so users can access relevant information when they need it.",
    icon: Database,
  },
  {
    id: "automation",
    label: "Automation",
    title: "Turn repetitive work into connected workflows.",
    description:
      "Connect applications, decisions and actions into automated processes that reduce manual effort and keep work moving.",
    icon: Workflow,
  },
  {
    id: "ml",
    label: "Machine Learning",
    title: "Models designed around the signals that matter.",
    description:
      "Use predictive models, classification and recommendation systems where data can improve decisions and customer experiences.",
    icon: BrainCircuit,
  },
];

const businessPillars = [
  {
    title: "Customer",
    description:
      "Create faster, more useful customer experiences with AI support, conversational interfaces and intelligent assistance.",
    icon: MessageSquare,
  },
  {
    title: "Sales",
    description:
      "Qualify opportunities, automate follow-ups and give sales teams better information at the right moment.",
    icon: GitBranch,
  },
  {
    title: "Operations",
    description:
      "Connect business processes, applications and repetitive tasks into workflows that are easier to manage.",
    icon: Workflow,
  },
  {
    title: "Intelligence",
    description:
      "Turn business knowledge and data into systems that help teams find information and make better decisions.",
    icon: BrainCircuit,
  },
];

const industries = [
  {
    title: "Startups & SaaS",
    slug: "startups-saas",
    description:
      "Build AI products, automate operations and create scalable customer experiences.",
    image:
      "/assets/industry/01-startups-saas.webp",
  },
  {
    title: "Education",
    slug: "education",
    description:
      "Create intelligent learning experiences, knowledge assistants and education workflows.",
    image:
      "/assets/industry/02-education.webp",
  },
  {
    title: "Healthcare",
    slug: "healthcare",
    description:
      "Support information-heavy workflows with structured AI systems and responsible automation.",
    image:
      "/assets/industry/04-healthcare.webp",
  },
  {
    title: "Finance",
    slug: "finance",
    description:
      "Improve information workflows, customer interactions and operational decision support.",
    image:
      "/assets/industry/05-finance.webp",
  },
  {
    title: "Retail & E-commerce",
    slug: "retail-ecommerce",
    description:
      "Connect recommendations, customer support, sales workflows and product experiences.",
    image:
      "/assets/industry/06-retail-ecommerce.webp",
  },
//   {
//     title: "Professional Services",
//     slug: "professional-services",
//     description:
//       "Turn internal knowledge and repetitive processes into more efficient business workflows.",
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
//   },
  {
    title: "Agriculture",
    slug: "agriculture",
    description:
      "Use data, machine learning and computer vision to support better agricultural decisions.",
    image:
      "/assets/industry/03-agriculture.webp",
  },
//   {
//     title: "SMEs",
//     slug: "smes",
//     description:
//       "Bring practical AI, automation and custom software capabilities to growing businesses.",
//     image:
//       "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
//   },
];


function SolutionCard({
  solution,
}: {
  solution: SolutionData;
}) {
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group flex h-full min-h-[280px] flex-col border-t border-[#29443B]/80 pt-6 sm:min-h-[300px] lg:min-h-[240px]"
    >
      {/* Title */}
      <h3 className="min-h-[2.4em] max-w-50 font-sans
                text-xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]
             lg:max-w-150
                lg:text-2xl
                lg:leading-[1.25] transition-colors duration-300 group-hover:text-[#29443B] ">
        {solution.name}
      </h3>

      {/* Description */}
      <p className="mt-5 min-h-[4.65em] max-w-[250px] text-[15px] text-base leading-7 text-[#101827] sm:text-lg sm:leading-6 lg:text-[16px] lg:max-w-[350px]">
        {solution.seo.description}
      </p>

      {/* Explore link */}
      {/* <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[11px] font-medium text-[#303030] lg:text-lg transition-colors duration-300 group-hover:text-[#426aab]">
        Explore solution

        <ArrowRight
          size={13}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span> */}
    </Link>
  );
}
export default function SolutionsPage() {
  const rootRef = useRef<HTMLElement>(null);

  const [activeCapability, setActiveCapability] = useState(0);

  const customerSales = solutions.filter(
    (solution) => solution.category === "Customer & Sales"
  );

  const operations = solutions.filter(
    (solution) => solution.category === "Operations & Intelligence"
  );

  const activeCapabilityData = capabilityTabs[activeCapability];
  const ActiveCapabilityIcon = activeCapabilityData.icon;


const [activeIndustry, setActiveIndustry] = useState(0);

const industriesSectionRef = useRef<HTMLElement>(null);
const industryVisualRef = useRef<HTMLDivElement>(null);
const industryContentRef = useRef<HTMLDivElement>(null);

const activeIndustryData = industries[activeIndustry];

useEffect(() => {
  const section = industriesSectionRef.current;

  if (!section) return;

  const ctx = gsap.context(() => {
    gsap.fromTo(
      "[data-industry-heading]",
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      "[data-industry-panel]",
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      }
    );
  }, section);

  return () => ctx.revert();
}, []);

useLayoutEffect(() => {
  const elements = [
    industryVisualRef.current,
    industryContentRef.current,
  ].filter(Boolean);

  if (!elements.length) return;

  gsap.fromTo(
    elements,
    {
      opacity: 0.5,
      y: 8,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power2.out",
      stagger: 0.04,
    }
  );
}, [activeIndustry]);

function selectIndustry(index: number) {
  if (index === activeIndustry) return;
  setActiveIndustry(index);
}
  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const ctx = gsap.context(() => {
      const hero = gsap.timeline();

      hero
        .fromTo(
          "[data-hero-eyebrow]",
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          }
        )
        .fromTo(
          "[data-hero-line]",
          {
            yPercent: 110,
          },
          {
            yPercent: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .fromTo(
          "[data-hero-copy]",
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-cta]",
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.45"
        );

      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            {
              y: 55,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 84%",
                once: true,
              },
            }
          );
        });

      gsap.utils
        .toArray<HTMLElement>("[data-card]")
        .forEach((element, index) => {
          gsap.fromTo(
            element,
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: (index % 4) * 0.07,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="overflow-hidden bg-[#f7f6f2] text-[#101827]"
    >
      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative min-h-[92vh] bg-white">
        <div className="mx-auto flex min-h-[90vh] max-w-[1600px] flex-col items-center justify-center text-center px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-22 lg:pb-20 lg:pt-40">
          <div
            data-hero-eyebrow
            className="flex items-center  
            mb-5
            text-[12px]
            font-medium
            uppercase
            leading-[1.4]
            tracking-[0.035em]
            md:mb-5
            max-sm:mb-[19px]
            max-sm:text-[11px]s"
          >
            Solutions
           
          </div>

          <h1 className="  max-w-[1200px] 
              
                font-sans
                text-4xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                AI solutions for every business workflow.
              </span>
            </span>

            
          
          </h1>

         <p
  data-hero-copy
  className="mt-8 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8"
>
  Intelligent Solutions designed around the way your
  customers, teams and business{" "}
  <span className="hidden sm:inline">processes actually</span>{" "}
  work.
</p>
          <div data-hero-cta className="mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#101827] px-6 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              Talk to Mentroid

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
<Partners/>
        </div>
        
      </section>

     

      {/* ============================================================
          POSITIONING
      ============================================================ */}

      <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-20 lg:pt-15">
        <div
          data-reveal
          className="mx-auto max-w-[1600px]pt-10"
        >
          <div >
            

            <div>
              <h2 className="max-w-[1200px] 
              
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
                Empower the teams that keep your business moving.
              </h2>

              <p className="mt-7 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
                AI becomes valuable when it is connected to the work
                people already do. Mentoroid builds solutions that
                fit into customer conversations, sales processes,
                internal operations and information workflows.
              </p>
            </div>
          </div>
        </div>
      </section>
{/* visual */}
<section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-10">
  <div
    data-reveal
    className="mx-auto max-w-[1600px]"
  >
    <div className="relative w-full overflow-hidden rounded-[16px] bg-white">
      <img
        src="/assets/solutions/hero/team.webp"
        alt="Mentroid AI solutions across customer, sales and business operations"
        className="block h-auto w-full object-contain"
      />
    </div>
    
<div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-2 px-2 py-24 sm:px-8 sm:py-32 lg:px-12 ">       
     {customerSales.map((solution) => (
    <div data-card key={solution.slug}>
      <SolutionCard solution={solution} />
    </div>
  ))}
      {operations.map((solution) => (
        <div data-card key={solution.slug}>
          <SolutionCard solution={solution} />
        </div>
      ))}
    </div>
  </div>
  
</section>
    


   



{/* ============================================================
    INDUSTRIES
============================================================ */}

<section
  ref={industriesSectionRef}
  id="industries"
  className="relative overflow-hidden bg-white py-20 text-[#17191f] sm:py-28 lg:py-22 lg:pb-30"
>
  <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
    {/* SECTION HEADING — same structure as ServiceApplications */}
    <div
      data-industry-heading
      className="mb-14 text-center sm:mb-20 lg:mb-24"
    >
      <h2
        className="
          mx-auto
          max-w-6xl font-sans
          max-w-2xl
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]
        "
      >
        Intelligence built for every industry.
      </h2>
    </div>

    {/* SAME MAIN SPLIT LAYOUT AS ServiceApplications */}
    <div className="grid items-start gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 xl:gap-28">
      {/* LEFT: INDUSTRY SELECTOR + EXPANDED CONTENT */}
      <div data-industry-panel className="min-w-0">
        <div className="border-t border-[#25272d]">
          {industries.map((industry, index) => {
            const isActive = index === activeIndustry;

            return (
              <div
                key={industry.slug}
                className={`group relative block w-full border-b border-[#d9d9dc] py-5 text-left transition-colors duration-300 sm:py-6 ${
                  isActive
                    ? "border-b-[#25272d]"
                    : "hover:bg-[#f8f9fc]"
                }`}
              >
                {/* SAME ACTIVE ACCENT */}
                <span
                  className={`absolute left-0 top-0 h-[3px] transition-all duration-500 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                  style={{
                    background:
                      "linear-gradient(90deg, #FF765F 0%, #D66F9C 50%, #536FCE 100%)",
                  }}
                />

                {/* SAME TITLE SIZE AND ALIGNMENT */}
                <button
                  type="button"
                  onClick={() => selectIndustry(index)}
                  aria-expanded={isActive}
                  aria-controls={`industry-description-${industry.slug}`}
                  className="block w-full text-left"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-xl font-normal tracking-[-0.04em] transition-colors duration-300 sm:text-[28px]">
                      {industry.title}
                    </span>
                  </span>
                </button>

                {/* SAME ACTIVE EXPANSION */}
                <div
                  id={`industry-description-${industry.slug}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isActive
                      ? "mt-5 grid-rows-[1fr] opacity-100"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                  aria-hidden={!isActive}
                >
                  <div className="overflow-hidden">
                    <div ref={isActive ? industryContentRef : undefined}>
                      <p className="max-w-xl text-sm leading-7 text-[#101827] sm:text-[22px]">
                        {industry.description}
                      </p>

                      <Link
                        href={`/industries/${industry.slug}`}
                        tabIndex={isActive ? 0 : -1}
                        className="group/link mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#29443B] transition-colors duration-300 hover:text-[#354DA8]"
                      >
                        Explore industry
                        <ArrowRight
                          size={16}
                          strokeWidth={1.7}
                          className="transition-transform duration-300 group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT: SAME DYNAMIC IMAGE PANEL */}
      <div
        data-industry-panel
        className="min-w-0 lg:sticky lg:top-24"
      >
        <div
          ref={industryVisualRef}
  className="relative aspect-[4/5] max-h-[660px] overflow-hidden rounded-[22px] border border-[#d9def0] bg-[#e9ecf8] sm:rounded-[28px] lg:aspect-[4/4.5]"
        >
          <div
    className="absolute inset-0
      [background-image:linear-gradient(to_right,rgba(100,116,139,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,0.18)_1px,transparent_1px)]
      [background-size:40px_40px]"
  />
          <img
            key={activeIndustryData.slug}
            src={activeIndustryData.image}
            alt={`${activeIndustryData.title} industry`}
            className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500"
            loading="lazy"
          />

        </div>
      </div>
    </div>
  </div>
</section>


     
{/* ============================================================
    AI CAPABILITIES
============================================================ */}

<section className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:pt-36">
  <div className="mx-auto max-w-[1600px]">

    {/* HEADING */}

    <div data-reveal className="text-center">
      <h2 className="mx-auto max-w-6xl font-sans
          max-w-2xl
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
        Power critical use cases with advanced AI capabilities.
      </h2>

      <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
        The solution is the outcome. These are the building
        blocks we use to make it possible.
      </p>
    </div>

    {/* TABS */}

    <div className="mt-12 flex justify-center sm:mt-16">
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#f1f1f1] p-1.5 scrollbar-hide">
        {capabilityTabs.map((tab, index) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveCapability(index)}
            className={`whitespace-nowrap rounded-full px-4 py-2.5 text-[10px] 
                font-sans
                text-lg
                font-normal
                leading-snug
                tracking-[-0.035em] transition-all duration-300 sm:px-6 sm:text-xs ${
              activeCapability === index
                ? "bg-[#17191f] text-white"
                : "text-[#27292d] hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>

    {/* CAPABILITY CONTENT */}

    <div
      data-reveal
      className="mt-12 grid min-h-[440px] items-center gap-10 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
    >

      {/* LEFT CONTENT */}

      <div className="flex min-w-0 flex-col justify-center py-8 lg:py-16">

       

        <h3
          key={activeCapability}
          className="mt-6  font-sans
          max-w-2xl
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-5xl
                lg:leading-[1.25]"
        >
          {activeCapabilityData.label}
        </h3>

        <p
          key={`description-${activeCapability}`}
          className="mt-6  max-w-lg text-base leading-7 text-[#101827] sm:text-lg sm:leading-8"
        >
          {activeCapabilityData.description}
        </p>

       
      </div>

      {/* RIGHT VISUAL */}

      <div
        key={`visual-${activeCapability}`}
        className="relative min-h-[400px] overflow-hidden rounded-[20px] border border-[#e8e8e8] bg-[#f3f3f2] sm:min-h-[480px] lg:min-h-[550px]"
      >

        {/* DOT GRID */}

        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(#c9c9c9 0.8px, transparent 0.8px)",
            backgroundSize: "4px 4px",
          }}
        />

        {/* GRID LINES */}

        <div className="absolute inset-0">
          <div className="absolute left-[28%] top-0 h-full border-l border-dashed border-[#d5d5d5]" />
          <div className="absolute left-[72%] top-0 h-full border-l border-dashed border-[#d5d5d5]" />
          <div className="absolute left-0 top-[25%] w-full border-t border-dashed border-[#d5d5d5]" />
          <div className="absolute left-0 top-[75%] w-full border-t border-dashed border-[#d5d5d5]" />
        </div>

        {/* FLOATING CAPABILITY CARDS */}

        <div className="relative z-10 flex min-h-[400px] flex-col justify-center gap-5 px-5 py-12 sm:min-h-[480px] sm:gap-6 sm:px-10 lg:min-h-[550px] lg:px-12">

          {/* CARD 1 */}

          <div className="w-[88%] rounded-xl border border-[#dedede] bg-white p-4 shadow-[0_8px_25px_rgba(0,0,0,0.035)] sm:w-[78%] sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#17191f] text-xs text-white">
                {activeCapabilityData.label.charAt(0)}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-[#202126] sm:text-sm">
                  {activeCapabilityData.label}
                </p>
                <p className="mt-1 text-[9px] text-[#858585]">
                  Mentroid capability
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded border border-[#e7e7e7] bg-[#f8f8f8] px-2 py-1 text-[9px] text-[#62666d]">
                <span className="mr-1 text-green-600">●</span>
                Ready
              </span>
              <span className="rounded border border-[#e7e7e7] bg-[#f8f8f8] px-2 py-1 text-[9px] text-[#62666d]">
                <span className="mr-1 text-green-600">●</span>
                Connected
              </span>
            </div>
          </div>

          {/* CARD 2 */}

          <div className="ml-auto w-[88%] rounded-xl border border-[#dedede] bg-white p-4 shadow-[0_8px_25px_rgba(0,0,0,0.035)] sm:w-[78%] sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#17191f] text-xs text-white">
                <ActiveCapabilityIcon size={16} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-[#202126] sm:text-sm">
                  {activeCapabilityData.title}
                </p>
                <p className="mt-1 text-[9px] text-[#858585]">
                  Intelligent processing
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded border border-[#e7e7e7] bg-[#f8f8f8] px-2 py-1 text-[9px] text-[#62666d]">
                <span className="mr-1 text-green-600">●</span>
                Active
              </span>
              <span className="rounded border border-[#e7e7e7] bg-[#f8f8f8] px-2 py-1 text-[9px] text-[#62666d]">
                Processing
              </span>
            </div>
          </div>

          {/* CARD 3 */}

          <div className="w-[88%] rounded-xl border border-[#dedede] bg-white p-4 shadow-[0_8px_25px_rgba(0,0,0,0.035)] sm:w-[78%] sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#17191f] text-xs text-white">
                03
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-[#202126] sm:text-sm">
                  Business workflows
                </p>
                <p className="mt-1 line-clamp-2 text-[9px] leading-4 text-[#858585]">
                  {activeCapabilityData.description}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded border border-[#e7e7e7] bg-[#f8f8f8] px-2 py-1 text-[9px] text-[#62666d]">
                <span className="mr-1 text-green-600">●</span>
                Ready
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

      {/* ============================================================
          BUSINESS PILLARS
      ============================================================ */}

      <section className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-30">
        <div className="mx-auto max-w-[1600px]">
          <div data-reveal className="mb-14">
            
            <h2 className="mt-5 max-w-4xl text-3xl font-normal leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-6xl">
              One intelligent layer. Many business outcomes.
            </h2>
          </div>

          <div className="grid  sm:grid-cols-2 lg:grid-cols-4">
            {businessPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <div
                  key={pillar.title}
                  data-card
                  className=" p-6 sm:p-8 lg:p-10"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#29443B]">
                    <Icon size={37} />
                  </div>

                  <h3 className="mt-12
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-2xl
                lg:leading-[1.25]">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-[#101827]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          CTA
      ============================================================ */}

      <section
   
      className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12"
    >
      <div className="relative isolate flex rounded-2xl min-h-[300px] items-center justify-center overflow-hidden bg-[#163b31] px-5 py-16 text-center text-white sm:min-h-[360px] sm:py-20 lg:min-h-[660px]">
        {/* Background image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-contain bg-center"
          style={{
            backgroundImage: "url('/assets/cta/solutionscta.webp')",
          }}
        />

        {/* Subtle overlay for text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-black/30"
        />

        <div className="w-full max-w-4xl">
          <h2
            data-cta-content
            className="text-3xl font-normal leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl lg:text-[70px]"
          >
            Ready to put AI to work?
          </h2>

          <a
            href="/contact"
            className=" mt-7
    group relative isolate inline-flex min-h-11 w-full
    items-center justify-center gap-2 overflow-hidden rounded-[10px]
    p-[2px]
    transition-transform duration-300 ease-out
    hover:-translate-y-0.5
    active:translate-y-0
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[#29443b] focus-visible:ring-offset-2
    sm:w-auto sm:min-h-12 sm:gap-2.5
    md:px-0 lg:min-h-[52px] xl:px-0
  "
          >
            {/* White button surface */}
            <span
              className="
      relative isolate inline-flex min-h-10 w-full
      items-center justify-center gap-2 overflow-hidden rounded-[10px]
      bg-white px-5 py-3 text-xs font-medium text-black
      sm:min-h-11 sm:gap-2.5 sm:px-5 sm:text-sm
      md:px-6 lg:min-h-12 lg:px-7 xl:px-8
    "
            >
              {/* Sliding shine */}
              <span
                aria-hidden="true"
                className="
        pointer-events-none absolute inset-y-0 -left-1/2 z-0
        w-1/3 -skew-x-[20deg] bg-gradient-to-r
        from-transparent via-black/10 to-transparent
        transition-transform duration-700 ease-out
        group-hover:translate-x-[450%]
        motion-reduce:transition-none
      "
              />

              <span className="relative z-10">Start Your AI Project</span>

              <ArrowUpRight
                size={16}
                className="
        relative z-10 shrink-0 transition-transform duration-300
        group-hover:translate-x-0.5 group-hover:-translate-y-0.5
        sm:h-[17px] sm:w-[17px]
      "
              />
            </span>
          </a>
        </div>
      </div>
    </section>
    </main>
  );
}

function CheckIcon() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#101827] text-white">
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.5 6.2L4.7 8.4L9.5 3.6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}