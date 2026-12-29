"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Layers3,
  Workflow,
   MessageCircle,
  Target,
  PenTool,
 
  Rocket,
  TrendingUp,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  serviceList,
  type ServiceData,
} from "@/data/services/services";
import Partners from "../sections/Partners";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);
const services = [
  {
    number: "01",
    title: "AI Development",
    slug: "ai-development",
    description:
      "Develop intelligent AI solutions that understand your business needs, streamline operations and create smarter customer experiences.",
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "AI Automation",
    slug: "ai-automation",
    description:
      "Automate repetitive tasks, connect business workflows and help your team focus on work that matters most.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Custom Chatbots",
    slug: "ai-chatbot-development",
    description:
      "Build intelligent chatbots that understand conversations, answer questions and deliver helpful customer support around the clock.",
    icon: Bot,
  },
  {
    number: "04",
    title: "ML Model Development",
    slug: "ml-model-development",
    description:
      "Turn your business data into predictive models that uncover patterns, support better decisions and improve outcomes.",
    icon: Cpu,
  },
  {
    number: "05",
    title: "AI SaaS Development",
    slug: "ai-saas-development",
    description:
      "Transform your ideas into scalable AI-powered SaaS products designed for real users, evolving needs and long-term growth.",
    icon: Layers3,
  },
  {
    number: "06",
    title: "Software Development",
    slug: "web-software-development",
    description:
      "Create modern websites, powerful web applications and custom software tailored to your business goals and workflows.",
    icon: Code2,
  },
];

const capabilityItems = [
  {
    number: "01",
    title: "AI Engineering",
    description:
      "Generative AI, AI agents, RAG systems, intelligent assistants and production AI applications.",
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "Machine Learning",
    description:
      "Predictive models, classification, recommendation systems and data-driven intelligence.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Automation",
    description:
      "AI-powered workflows that connect business processes, APIs, applications and people.",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Software Engineering",
    description:
      "Modern web applications, SaaS platforms, dashboards, APIs and custom business software.",
    icon: Code2,
  },
];



const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your goals, users and business challenges.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Define",
    description:
      "We identify the right solution, scope and technology.",
    icon: Target,
  },
  {
    number: "03",
    title: "Design",
    description:
      "We plan the experience, architecture and system.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Build",
    description:
      "We develop, integrate and test your solution.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We deploy your solution, ready for real-world use.",
    icon: Rocket,
  },
  {
    number: "06",
    title: "Improve",
    description:
      "We monitor, refine and improve as your business grows.",
    icon: TrendingUp,
  },
];

function ServiceRow({
  service,
}: {
  service: ServiceData;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block border-t border-black/15 py-8 sm:py-9"
    >
      <div className="grid gap-5 sm:grid-cols-[70px_1fr_40px] sm:items-start sm:gap-8">
        <span className="text-[10px] font-medium tracking-[0.18em] text-[#858b93]">
          {service.number}
        </span>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-normal tracking-[-0.04em] text-[#101827] transition-colors duration-300 group-hover:text-[#426aab] sm:text-3xl">
              {service.name}
            </h3>

            <span className="rounded-full border border-black/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.15em] text-[#7b828b]">
              {service.shortName}
            </span>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#626a74] sm:text-base">
            {service.hero.description}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.16em] text-[#69727d]">
            Explore service
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>

        <div className="hidden sm:flex sm:justify-end">
          <ArrowUpRight
            size={21}
            className="text-[#8b929b] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#426aab]"
          />
        </div>
      </div>
    </Link>
  );
}

export default function ServicesPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeCapability, setActiveCapability] = useState(0);

  const activeCapabilityItem = capabilityItems[activeCapability];
  const ActiveIcon = activeCapabilityItem.icon;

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
          "-=0.35"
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
        )
        .fromTo(
          "[data-hero-cta]",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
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

      gsap.utils
        .toArray<HTMLElement>("[data-service-card]")
        .forEach((element, index) => {
          gsap.fromTo(
            element,
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: (index % 2) * 0.08,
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
            Services
           
          </div>
          <h1 className="max-w-[1200px] 
              
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]">
           
             Technology built around what business demands
           

           
          </h1>

          <p
            data-hero-copy
            className="mt-8 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8"
          >
            AI development, automation, machine learning, SaaS and
            software engineering — designed around real business
            problems and built for real-world use.
          </p>

          <div data-hero-cta className="mt-10">
            <Link
              href="/contact"
             className="group inline-flex items-center gap-3 rounded-full bg-[#101827] px-6 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              Start a conversation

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

     <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-20 lg:pt-15">
        <div
          data-reveal
          className="mx-auto max-w-[1600px]pt-10"
        >
          <div className="">
          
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
                Technology should solve the problem, not become the
                problem.
              </h2>

              <p className="mt-7 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
                Mentoroid brings AI, software engineering and
                automation together to build systems that are useful
                from day one and capable of growing with the business.
              </p>
            </div>
          </div>
        
        </div>
        
      </section>

      {/* ============================================================
          VISUAL / SERVICE SYSTEM
      ============================================================ */}

   <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-10">
  <div
    data-reveal
    className="mx-auto max-w-[1600px]"
  >
    <div className="relative w-full overflow-hidden rounded-[16px] bg-white">
      <img
        src="/assets/services/team.webp"
        alt="Mentroid AI solutions across customer, sales and business operations"
        className="block h-auto w-full object-contain"
      />
    </div>
  </div>
</section>
{/* <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-10">
  <div
    data-reveal
    className="mx-auto max-w-[1600px]"
  >
    <div className="relative w-full overflow-hidden rounded-[16px] bg-white">
      <img
        src="/assets/expertise/ai.webp"
        alt="Mentroid AI solutions across customer, sales and business operations"
        className="block h-auto w-full object-contain"
      />
    </div>
  </div>
</section> */}

      {/* ============================================================
          SERVICES
      ============================================================ */}



<section className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:pt-30">
  <div className="mx-auto max-w-[1600px]">

    {/* SECTION HEADING */}

    <div data-reveal className="mb-16 lg:mb-20">
      {/* <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#737b85]">
        Our services
      </p> */}

      <h2 className="max-w-[1200px] 
              mt-5
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
        Everything you need to build, automate and grow.
      </h2>

      <p className="mt-7 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
        From intelligent AI systems to custom software, explore
        the services that help turn business challenges into
        meaningful solutions.
      </p>
    </div>

    {/* SERVICES GRID */}

<div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-2 px-2 py-24 sm:px-8 sm:py-5 lg:px-12 ">       
    {services.map((service) => {
  const Icon = service.icon;

        return (
          <div
            key={service.slug}
            data-service-card
       
                  className="group flex h-full min-h-[280px] flex-col pt-6 sm:min-h-[300px] lg:min-h-[240px] py-8 sm:py-9"

          >
            {/* ICON */}

            <div className="mb-7 flex h-9 w-9 items-center justify-center text-[#29443B] transition-transform duration-300 group-hover:-translate-y-1">
              <Icon size={40} strokeWidth={1.6} />
            </div>

            {/* TITLE */}

            <h3 className="min-h-[1.4em] max-w-50 font-sans
                text-xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]
             lg:max-w-150
                lg:text-2xl
                lg:leading-[1.25] transition-colors duration-300 group-hover:text-[#29443B]">
              {service.title}
            </h3>

            {/* DESCRIPTION */}

      <p className="mt-5 min-h-[4.65em] max-w-[250px] text-[15px] text-base leading-7 text-[#101827] sm:text-lg sm:leading-6 lg:text-[16px] lg:max-w-[350px]">
              {service.description}
            </p>

            {/* LINK */}

            <Link
              href={`/services/${service.slug}`}
              className="mt-7 inline-flex items-center gap-2 text-md font-medium text-[#17191f] transition-colors duration-300 hover:text-[#29443B]"
            >
              Learn more

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        );
      })}
    </div>

  </div>
</section>

      {/* ============================================================
          CAPABILITIES
      ============================================================ */}

      <section className="bg-white px-5 py-10 sm:px-8 sm:py-4 lg:px-12 lg:pb-30">
        <div className="mx-auto max-w-[1600px]">
          <div data-reveal className="text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#737b85]">
              Our capabilities
            </p>

            <h2 className="mx-auto mt-5 max-w-[1200px] 
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
              Different technologies.
              <br />
              One connected approach.
            </h2>

            <p className="mx-auto mt-6  max-w-xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
              The best solutions rarely depend on one technology.
              We combine the right capabilities around the problem.
            </p>
          </div>

        
<div className="mt-16 grid overflow-hidden rounded-[20px] border border-[#29443B]/40 bg-white shadow-[0_18px_55px_rgba(16,24,39,0.16)] lg:grid-cols-[0.75fr_1.25fr]">

  {/* LEFT — DARK GREEN PANEL */}

 <div className="relative overflow-hidden border-b border-white/15 p-7 text-white sm:p-10 lg:border-b-0 lg:border-r lg:border-white/15 lg:p-14">

  {/* Background Image */}
  <Image
    src="/assets/services/bg.webp"
    alt="bg"
    fill
    priority
    sizes="(max-width: 1023px) 100vw, 50vw"
    className="object-cover"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#14251f]/65" />

  {/* Content */}
  <div className="relative z-10">
    {capabilityItems.map((item, index) => {
      const Icon = item.icon;

      return (
        <button
          key={item.number}
          type="button"
          onClick={() => setActiveCapability(index)}
          className={`group flex w-full items-center gap-4 border-b border-white/15 py-5 text-left transition-all duration-300 last:border-b-0 ${
            activeCapability === index
              ? "text-white"
              : "text-white/90 hover:text-white/85"
          }`}
        >
          <span className="text-[9px] tracking-[0.15em] text-white/60">
            {item.number}
          </span>

          <span className="flex-1 font-sans text-lg font-normal leading-snug tracking-[-0.035em] sm:text-xl">
            {item.title}
          </span>

          <Icon
            size={27}
            strokeWidth={1.6}
            className={`shrink-0 transition-all duration-300 ${
              activeCapability === index
                ? "translate-x-1 text-white"
                : "text-white/60 group-hover:text-white"
            }`}
          />
        </button>
      );
    })}
  </div>
</div>

  {/* RIGHT — WHITE PANEL */}

  <div className="relative flex min-h-[420px] items-center overflow-hidden bg-white p-7 sm:min-h-[500px] sm:p-12 lg:p-16">

    {/* Subtle decorative circles */}


    <div className="relative z-10 max-w-xl">

      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#29443B] text-white shadow-md shadow-[#29443B]/20">
        <ActiveIcon size={27} strokeWidth={1.6} />
      </div>

      <h3 className="mt-7 font-sans text-3xl font-normal leading-snug tracking-[-0.035em] text-[#29443B] sm:text-4xl lg:text-5xl lg:leading-[1.2]">
        {activeCapabilityItem.title}
      </h3>

      <p className="mt-6 max-w-xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
        {activeCapabilityItem.description}
      </p>

      <div className="mt-9 flex flex-wrap gap-2 ">
        {activeCapability === 0 && (
          <>
            <Tag>Generative AI</Tag>
            <Tag>AI Agents</Tag>
            <Tag>RAG</Tag>
          </>
        )}

        {activeCapability === 1 && (
          <>
            <Tag>Prediction</Tag>
            <Tag>Classification</Tag>
            <Tag>Recommendations</Tag>
          </>
        )}

        {activeCapability === 2 && (
          <>
            <Tag>Workflows</Tag>
            <Tag>APIs</Tag>
            <Tag>Integrations</Tag>
          </>
        )}

        {activeCapability === 3 && (
          <>
            <Tag>Next.js</Tag>
            <Tag>React</Tag>
            <Tag>Node.js</Tag>
          </>
        )}
      </div>
    </div>
  </div>
</div>

        </div>
      </section>

      {/* ============================================================
          PROCESS
      ============================================================ */}

    
{/* ============================================================
    OUR PROCESS — HORIZONTAL TIMELINE
============================================================ */}

<section className="overflow-hidden bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-20">
  <div className="mx-auto max-w-[1600px]">

    {/* HEADING */}

    <div data-reveal className="mb-16 max-w-3xl lg:mb-24">
      {/* <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#737b85]">
        How we work
      </p> */}

      <h2 className="mt-5 max-w-[1200px] 
              
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
        From first conversation to something people can use.
      </h2>

      <p className="mt-6 max-w-xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
        A thoughtful process that takes your idea from an initial
        conversation to a solution built for the real world.
      </p>
    </div>

    {/* TIMELINE */}

    <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-6 lg:gap-5">

      {processSteps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={step.number}
            data-process-step
            className="relative min-w-0 "
          >

            {/* ICON + CONNECTING LINE */}

            <div className="relative mb-8 flex items-center lg:mb-10">

              {/* ICON CONTAINER */}

              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#29443B]/25 bg-white text-[#29443B] shadow-[0_4px_14px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-[#29443B] hover:bg-[#29443B] hover:text-white sm:h-16 sm:w-16">
                <Icon size={23} strokeWidth={1.5} />
              </div>

              {/* HORIZONTAL CONNECTOR */}

              {index !== processSteps.length - 1 && (
                <div className="absolute left-14 top-1/2 hidden h-px w-[calc(100%+1.25rem)] -translate-y-1/2 bg-[#29443B]/25 lg:block">
                  <span className="absolute -right-1 -top-[3px] h-[7px] w-[7px] rounded-full bg-[#29443B]/50" />
                </div>
              )}

              {/* MOBILE VERTICAL CONNECTOR */}

              {/* {index !== processSteps.length - 1 && (
                <div className="absolute left-7 top-14 h-[calc(100%+2.5rem)] w-px bg-[#29443B]/20 sm:hidden" />
              )} */}
            </div>

            {/* CONTENT */}

            <div>
              <p className="text-[10px] font-medium tracking-[0.18em] text-[#858b93]">
                STEP {step.number}
              </p>

              <h3 className="mt-3 font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-2xl
                lg:leading-[1.25]">
                {step.title}
              </h3>

              <p className="mt-3 max-w-[230px] text-sm leading-6 text-[#101827]">
                {step.description}
              </p>
            </div>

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
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/cta/servicescta.webp')",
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

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-black/10 bg-white px-3 py-2 text-[9px] uppercase tracking-[0.12em] text-[#68727e]">
      {children}
    </span>
  );
}