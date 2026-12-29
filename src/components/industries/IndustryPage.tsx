"use client";

import { useEffect, useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Sprout,
  HeartPulse,
  Landmark,
  ShoppingBag,
  BriefcaseBusiness,
  Rocket,
    BrainCircuit,
  Workflow,
  MessageSquare,
  Network,
  ScanEye,
  ChartNoAxesCombined,
  Database,
  Blocks,
} from "lucide-react";
import gsap from "gsap";

import type { CSSProperties, ElementType } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Partners from "../sections/Partners";
import Image from "next/image";
gsap.registerPlugin(ScrollTrigger);

type Industry = {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: ElementType;
  challenges: string[];
  solutions: string[];
};

const industries: Industry[] = [
  {
    number: "01",
    title: "Startups & SaaS",
    description:
      "Build intelligent products, automate operations and create AI-native experiences without slowing down product velocity.",
    href: "/industries/startups-saas",
    icon: Rocket,
    challenges: [
      "Rapid product development",
      "Customer support at scale",
      "Lead qualification",
      "Internal workflow automation",
    ],
    solutions: [
      "AI SaaS platforms",
      "AI customer support",
      "Lead qualification systems",
      "Product intelligence",
    ],
  },
  {
    number: "02",
    title: "Education",
    description:
      "Make learning more personalized with AI-powered assistance, intelligent content and automation across education workflows.",
    href: "/industries/education",
    icon: GraduationCap,
    challenges: [
      "Personalized learning",
      "Student support",
      "Content management",
      "Administrative workload",
    ],
    solutions: [
      "AI learning assistants",
      "Educational chatbots",
      "Knowledge systems",
      "Workflow automation",
    ],
  },
  {
    number: "03",
    title: "Agriculture",
    description:
      "Use data, machine learning and computer vision to support better agricultural decisions and operational efficiency.",
    href: "/industries/agriculture",
    icon: Sprout,
    challenges: [
      "Crop monitoring",
      "Yield prediction",
      "Agricultural data",
      "Operational efficiency",
    ],
    solutions: [
      "Predictive analytics",
      "Computer vision",
      "Crop intelligence",
      "Decision-support systems",
    ],
  },
  {
    number: "04",
    title: "Healthcare",
    description:
      "Build intelligent systems that help healthcare organizations manage information, workflows and patient-facing experiences.",
    href: "/industries/healthcare",
    icon: HeartPulse,
    challenges: [
      "Information management",
      "Patient communication",
      "Operational workflows",
      "Knowledge access",
    ],
    solutions: [
      "AI knowledge assistants",
      "Patient support systems",
      "Document intelligence",
      "Workflow automation",
    ],
  },
  {
    number: "05",
    title: "Finance",
    description:
      "Apply AI and automation to financial workflows, information systems, customer interactions and decision support.",
    href: "/industries/finance",
    icon: Landmark,
    challenges: [
      "Document-heavy workflows",
      "Customer operations",
      "Risk analysis",
      "Information retrieval",
    ],
    solutions: [
      "Document intelligence",
      "AI assistants",
      "Predictive analytics",
      "Process automation",
    ],
  },
   {
    number: "06",
    title: "SMEs",
    description:
      "Bring practical AI, automation and software capabilities to growing businesses without unnecessary complexity.",
    href: "/industries/smes",
    icon: Building2,
    challenges: [
      "Limited internal resources",
      "Manual operations",
      "Customer management",
      "Business growth",
    ],
    solutions: [
      "AI automation",
      "Custom software",
      "Customer support systems",
      "Business process automation",
    ],
  },
  {
    number: "07",
    title: "Retail & E-commerce",
    description:
      "Create smarter customer journeys, automate operations and use intelligence to improve product and sales decisions.",
    href: "/industries/ecommerce",
    icon: ShoppingBag,
    challenges: [
      "Customer support",
      "Product discovery",
      "Sales operations",
      "Customer retention",
    ],
    solutions: [
      "AI shopping assistants",
      "Recommendation systems",
      "Sales automation",
      "Customer intelligence",
    ],
  },
  {
    number: "08",
    title: "Professional Services",
    description:
      "Help service businesses automate repetitive work, organize knowledge and deliver faster client experiences.",
    href: "/industries/professional-services",
    icon: BriefcaseBusiness,
    challenges: [
      "Manual processes",
      "Knowledge management",
      "Client communication",
      "Repetitive operations",
    ],
    solutions: [
      "AI knowledge assistants",
      "Workflow automation",
      "Client-facing AI",
      "Business intelligence",
    ],
  },
 
];



const principles = [
  {
    number: "01",
    title: "Business Understanding",
    description:
      "We learn how your business works before deciding which technology makes sense.",
    image:
      "https://images.pexels.com/photos/8133993/pexels-photo-8133993.jpeg",
    imageAlt: "Team collaborating to understand business requirements",
    hoverColor: "#8a7b5f",
  },
  {
    number: "02",
    title: "Smart Opportunities",
    description:
      "We identify everyday tasks, decisions and customer needs where AI can make a real difference.",
    image:
      "https://images.pexels.com/photos/7698796/pexels-photo-7698796.jpeg",
    imageAlt: "Data analytics and business intelligence dashboard",
    hoverColor: "#668a91",
  },
  {
    number: "03",
    title: "Seamless Integration",
    description:
      "We build solutions that work naturally with your existing people, processes and systems.",
    image:
      "https://images.pexels.com/photos/5256819/pexels-photo-5256819.jpeg",
    imageAlt: "Team working together on an integrated project",
    hoverColor: "#7b82a6",
  },
  {
    number: "04",
    title: "Lasting Impact",
    description:
      "We create solutions that are easy to use, deliver measurable results and grow with your business.",
    image:
      "https://images.pexels.com/photos/7654193/pexels-photo-7654193.jpeg",
    imageAlt: "Business growth and performance analytics",
    hoverColor: "#698b9c",
  },
];



export default function IndustriesPage() {
  const rootRef = useRef<HTMLElement>(null);
  const approachRef = useRef<HTMLElement>(null);
  const approachHeadingRef = useRef<HTMLDivElement>(null);
  const [activeIndustry, setActiveIndustry] = useState<Industry>(
    industries[0]
  );
  

useLayoutEffect(() => {
  const section = approachRef.current;
  if (!section) return;

  const ctx = gsap.context(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    if (approachHeadingRef.current) {
      gsap.fromTo(
        approachHeadingRef.current,
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: approachHeadingRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }

    gsap.fromTo(
      "[data-approach-card]",
      { y: 30, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      }
    );

    ScrollTrigger.refresh();
  }, section);

  return () => ctx.revert();
}, []);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline();

      heroTimeline
        .fromTo(
          "[data-hero-eyebrow]",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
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
          "-=0.25"
        )
        .fromTo(
          "[data-hero-copy]",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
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
              opacity: 0,
              y: 55,
            },
            {
              opacity: 1,
              y: 0,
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
        <div className="mx-auto flex min-h-[90vh] max-w-[1600px] flex-col items-center justify-center text-center px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-20 lg:pb-20 lg:pt-40">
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
            max-sm:text-[11px]"
          >
            Industries
          </div>

           <h1 className=" max-w-[1200px] 
              
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]">
                   <span className="block overflow-hidden">
              <span data-hero-line className="block">
                AI that works where business operates.
                </span> </span> </h1>

        
              <p
  data-hero-copy
  className="mt-8 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8"

          >
              Every industry has different customers, workflows,
              constraints and opportunities. Mentoroid applies AI,
              machine learning, automation and software engineering
              around those realities.
            </p>
 <div data-hero-cta className="mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#101827] px-6 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
                Discuss your industry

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
          INTRO
      ============================================================ */}

    <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-20 lg:pt-16">
        <div
          data-reveal
          className="mx-auto max-w-[1600px] pt-10"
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
Technology should fit your business, not the other way around.              </h2>

              <p className="mt-7 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
                Whether you're building a SaaS product, managing a healthcare or education platform, or running an established business, the right AI starts with understanding how you work.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-10">
  <div
    data-reveal
    className="mx-auto max-w-[1600px]"
  >
    <div className="relative w-full overflow-hidden rounded-[16px] bg-white">
      <img
        src="https://images.pexels.com/photos/8438944/pexels-photo-8438944.jpeg"
        alt="Mentroid AI solutions across customer, sales and business operations"
        className="block h-auto w-full object-contain"
      />
    </div>
    

  </div>
  
</section>
      {/* ============================================================
          INDUSTRY SELECTOR
      ============================================================ */}

    

<section className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:pt-40">
  <div className="mx-auto max-w-[1600px]">

    {/* Section heading */}
     <div data-reveal className="mb-16">
           
            <h2 className="mt-5 max-w-[1200px] font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
          Built around the way your industry works.
        </h2>
      

      <p className="mt-6 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
        Every industry has different challenges. We build intelligent
        solutions around the way your business operates.
      </p>
    </div>

    {/* Industry selector */}
   
{/* Industry Tabs */}
<div
  data-reveal
  className="mb-10 flex flex-wrap items-center gap-3 sm:gap-4"
>
  {industries.map((industry) => {
    const isActive = activeIndustry.title === industry.title;

    return (
      <button
        key={industry.title}
        type="button"
        onClick={() => setActiveIndustry(industry)}
        aria-pressed={isActive}
       className={`rounded-full border px-5 py-3 text-[10px] font-medium uppercase tracking-[0.14em] transition-all duration-300
          ${
            isActive
              ? "border-[#101827] bg-[#101827] text-white"
              : "border-[#dedfe2] bg-white text-[#747b85] hover:border-[#101827] hover:text-[#101827]"
          }
        `}
      >
        {industry.title}
      </button>
    );
  })}
</div>


  
{/* Active Industry Panel */}
<div
  data-reveal
  key={activeIndustry.title}
  className="
    grid overflow-hidden
    rounded-[18px]
     border border-[#29443B]/40 bg-white shadow-[0_18px_55px_rgba(16,24,39,0.16)] lg:grid-cols-[0.75fr_1.25fr]
  "
>
  {/* Left — Dark Green Panel */}
  <div className="
  relative
  flex flex-col justify-between
  overflow-hidden
  p-7 text-white
  sm:p-10
  lg:py-32
">

  {/* Background Image */}
  <Image
    src="/assets/industries/bg.webp"
    alt="bg"
    fill
    priority
    sizes="(max-width: 1023px) 100vw, 50vw"
    className="object-cover transition-transform duration-700"
  />

  {/* Image Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Content */}
  <div className="relative z-10">
    <h3 className="
      mt-8 max-w-lg
      font-sans
      text-3xl
      font-normal
      leading-snug
      tracking-[-0.035em]
      text-white
      md:text-[2.8rem]
      lg:text-[45px]
      lg:leading-[1.25]
    ">
      {activeIndustry.title}
    </h3>

    <p className="
      mt-6 max-w-lg
      text-[14px] font-[450] leading-[1.6]
      tracking-[-0.02em] text-white
      sm:mt-7 sm:text-[15px]
      md:text-[18px]
      lg:mt-2
    ">
      {activeIndustry.description}
    </p>
  </div>

  <Link
    href={activeIndustry.href}
    className="
      group relative z-10 mt-12 inline-flex w-fit
      items-center gap-3
      border-b border-white/40
      pb-2 text-xs font-medium
      uppercase tracking-[0.13em]
      text-white
      transition-colors duration-300
      hover:border-white
    "
  >
    Explore industry

    <ArrowRight
      size={16}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </Link>
</div>

  {/* Right — White Panel */}
  <div className="
    grid gap-12
    bg-white p-7
    sm:p-10
    lg:grid-cols-2 lg:gap-10 lg:py-32
  ">

    {/* Challenges */}
    <div>
      <div className=" pb-5">
        <p className="
          text-[12px] font-medium
          uppercase tracking-[0.2em]
          text-[#29443B]
        ">
          The challenges
        </p>
      </div>

      <div className="mt-3">
        {activeIndustry.challenges.map((challenge, index) => (
          <div
            key={challenge}
            className="flex gap-4  py-3"
          >
            <span className="mt-0.5 text-[14px] tracking-wider font-semibold text-[#29443B]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <p className="text-sm leading-6 text-[#424b57]">
              {challenge}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Solutions */}
    <div>
      <div className=" pb-5">
        <p className="
          text-[12px] font-medium uppercase tracking-[0.2em] 
          text-[#29443B]
        ">
          What we can build
        </p>
      </div>

      <div className="mt-3">
        {activeIndustry.solutions.map((solution, index) => (
          <div
            key={solution}
            className="flex gap-4  py-3"
          >
            <span className="mt-0.5 text-[14px] tracking-wider font-semibold text-[#29443B]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="flex items-start gap-2">
            
              <p className="text-sm leading-6 text-[#424b57]">
                {solution}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

  </div>
</div>

  

  </div>
</section>


  

  



{/* INDUSTRIES APPROACH */}
<section
  ref={approachRef}
  id="industries-approach"
  className="w-full bg-white px-5 py-14 text-[#252525] sm:px-8 sm:py-16 lg:px-12 lg:py-20"
>
  <div className="mx-auto max-w-[1680px]">

    {/* Section heading */}
    <div
      ref={approachHeadingRef}
      className="mb-9 max-w-[1600px] sm:mb-12"
    >
      {/* <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#777]">
        Our approach
      </p> */}

      <h2 className="mt-5 max-w-[1600px] font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]">
        Industry context comes before technology.
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
        Every business is different. We understand your challenges,
        identify meaningful opportunities and build technology that
        creates lasting value.
      </p>
    </div>

    {/* Responsive card grid */}
    <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

      {principles.map((principle, index) => (
        <div
          key={principle.number}
          data-approach-card
          style={
            {
              "--card-hover-color": principle.hoverColor ?? "#536fce",
            } as CSSProperties
          }
          className="
            group relative isolate flex h-full min-h-[440px]
            min-w-0 flex-col overflow-hidden rounded-[22px]
            bg-[#f0eee9] text-[#252525]
            outline-none transition-transform duration-300
            hover:-translate-y-1
            motion-reduce:transform-none
            sm:min-h-[380px]
          "
        >
          {/* Bottom-to-top hover background */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0 z-0
              origin-bottom scale-y-0
              transition-transform duration-700
              ease-[cubic-bezier(0.22,1,0.36,1)]
              group-hover:scale-y-100
              motion-reduce:transition-none
            "
            style={{
              backgroundColor: "var(--card-hover-color)",
            }}
          />

          {/* Card content */}
          <div className="relative z-10 flex flex-1 flex-col p-4 sm:p-5">

            {/* Landscape image */}
            <div className="relative mb-6 aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-[#e3e0d8]">

              <Image
                src={principle.image}
                alt={principle.imageAlt}
                fill
                unoptimized
                sizes="
                  (max-width: 639px) 100vw,
                  (max-width: 1023px) 50vw,
                  25vw
                "
                className="
                  object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-[1.04]
                  motion-reduce:transition-none
                "
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-black/[0.04] transition-colors duration-500 group-hover:bg-transparent" />

              {/* Card number */}
              <span className="absolute left-4 top-4 text-xs font-medium tracking-[0.12em] text-white drop-shadow-md">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Principle title */}
            <p
              className="
               mb-5
            text-[12px]
            font-medium
            uppercase
            leading-[1.4]
            tracking-[0.035em]
            md:mb-5
            max-sm:mb-[19px]
            max-sm:text-[11px] transition-colors duration-500 group-hover:text-black
              "
            >
              {principle.title}
            </p>

            {/* Description */}
            <p
              className="
               mt-2 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8
              "
            >
              {principle.description}
            </p>
          </div>

          {/* Bottom interaction */}
          <div
            className="
              relative z-10 flex h-[62px] shrink-0
              items-center justify-between px-4
              text-[#252525] transition-colors duration-500
              group-hover:text-black sm:px-5
            "
          >
            <span className="text-sm font-normal sm:text-base">
              Our approach
            </span>

            <span className="flex h-8 w-8 items-center justify-center">
              <ArrowRight
                size={22}
                strokeWidth={1.5}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1.5
                  motion-reduce:transition-none
                "
              />
            </span>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>




      {/* ============================================================
          CROSS-INDUSTRY CAPABILITIES
      ============================================================ */}

   <section className="bg-white px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
  <div className="mx-auto max-w-[1600px]">
    <div data-reveal>
      {/* <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#737b85]">
        Across industries
      </p> */}

      <h2 className="mt-5 max-w-5xl text-3xl font-normal leading-[1.04] tracking-[-0.05em] sm:text-4xl lg:text-6xl">
        The same core capabilities can solve very different business problems.
      </h2>
    </div>

    <div
      data-reveal
      className="mt-16 grid  sm:grid-cols-2 lg:grid-cols-4 "
    >
      {[
        {
          title: "AI Development",
          icon: BrainCircuit,
        },
        {
          title: "AI Automation",
          icon: Workflow,
        },
        {
          title: "Custom Chatbots",
          icon: MessageSquare,
        },
        {
          title: "Machine Learning",
          icon: Network,
        },
        {
          title: "Computer Vision",
          icon: ScanEye,
        },
        {
          title: "Predictive Analytics",
          icon: ChartNoAxesCombined,
        },
        {
          title: "RAG Systems",
          icon: Database,
        },
        {
          title: "Custom AI Platforms",
          icon: Blocks,
        },
      ].map((capability) => {
        const Icon = capability.icon;

        return (
          <div
            key={capability.title}
            className="group  px-5 py-7 transition-colors duration-300 sm:px-6 sm:py-8 lg:min-h-[180px]"
          >
            <div className="flex items-start justify-between">
              
              <Icon
                size={60}
                strokeWidth={1.4}
                className="text-[#29443B] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110"
              />
            </div>

            <h3 className="mt-8 text-lg font-normal tracking-[-0.025em] text-[#17191d]">
              {capability.title}
            </h3>

          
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
            backgroundImage: "url('/assets/cta/industriescta.webp')",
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