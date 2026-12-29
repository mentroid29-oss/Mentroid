"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,

} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  expertiseDomains,
  type ExpertiseCategory,
  type ExpertiseDomain,
} from "@/data/expertise/expertise";
import Partners from "../sections/Partners";

gsap.registerPlugin(ScrollTrigger);

const expertiseImageMap: Record<
  string,
  {
    image: string;
    title: string;
    hoverColor: string;
    imageAlt: string;
  }
> = {
  "Generative AI": {
    image:
      "/assets/navbar/expertise/generative-ai.webp",
    title: "Creating beyond imagination.",
    hoverColor: "#536fce",
    imageAlt: "Generative AI",
  },

  "AI Agents": {
    image:
      "/assets/navbar/expertise/ai-agents.webp",
    title: "Intelligence that takes action.",
    hoverColor: "#668a91",
    imageAlt: "AI Agents",
  },

  "RAG Systems": {
    image:
      "/assets/navbar/expertise/rag-systems.webp",
    title: "Making knowledge work smarter.",
    hoverColor: "#7b82a6",
    imageAlt: "RAG Systems",
  },

  "Machine Learning": {
    image:
      "/assets/navbar/expertise/machine-learning.webp",
    title: "Learning from data. Delivering value.",
    hoverColor: "#698b9c",
    imageAlt: "Machine Learning ",
  },

  "Deep Learning": {
    image:
      "/assets/navbar/expertise/deep-learning.webp",
    title: "Uncovering patterns beneath the surface.",
    hoverColor: "#777eaa",
    imageAlt: "Deep Learning ",
  },

  "Computer Vision": {
    image:
      "/assets/navbar/expertise/computer-vision.webp",
    title: "Helping machines see and understand.",
    hoverColor: "#668c84",
    imageAlt: "Computer Vision",
  },

  "Predictive Analytics": {
    image:
      "/assets/navbar/expertise/predictive-analytics.webp",
    title: "Turning insights into foresight.",
    hoverColor: "#8a806b",
    imageAlt: "Predictive Analytics ",
  },

  "Workflow Automation": {
    image:
      "/assets/navbar/expertise/workflow-automation.webp",
    title: "Less manual work. More momentum.",
    hoverColor: "#65869a",
    imageAlt: "Workflow Automation",
  },
};


const technologyGroups = [
  {
    title: "Artificial Intelligence",
    items: [
      "Generative AI",
      "AI Agents",
      "RAG Systems",
      "Large Language Models",
      "Multimodal AI",
    ],
  },
  {
    title: "Machine Learning",
    items: [
      "Supervised Learning",
      "Deep Learning",
      "Predictive Analytics",
      "Recommendation Systems",
      "Classification",
    ],
  },
  {
    title: "Intelligent Systems",
    items: [
      "Computer Vision",
      "Workflow Automation",
      "Knowledge Systems",
      "Decision Support",
      "AI-powered Applications",
    ],
  },
  {
    title: "Engineering",
    items: [
      "Data Pipelines",
      "APIs & Integrations",
      "Cloud Applications",
      "Production AI",
      "Evaluation Systems",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Start with the problem",
    description:
      "Technology is selected after understanding the business task, users, data and expected outcome.",
  },
  {
    number: "02",
    title: "Build around the data",
    description:
      "Useful intelligence depends on relevant information, appropriate data pipelines and clear data boundaries.",
  },
  {
    number: "03",
    title: "Engineer for reality",
    description:
      "Production systems need permissions, validation, monitoring, reliability and sensible failure behaviour.",
  },
  {
    number: "04",
    title: "Measure what matters",
    description:
      "A technically impressive model is not enough. We evaluate the result against the actual task it needs to support.",
  },
];


function TechnologyAreas() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cleanups: Array<() => void> = [];
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row, index) => {
        if (!row || reduceMotion) return;

        const track = row.querySelector<HTMLElement>(".technology-marquee-track");
        const firstSet = track?.querySelector<HTMLElement>(".technology-marquee-set");
        if (!track || !firstSet) return;

        const direction = index % 2 === 0 ? -1 : 1;
        let tween: gsap.core.Tween | null = null;

        const createAnimation = () => {
          const distance = firstSet.getBoundingClientRect().width;
          if (!distance) return;

          tween?.kill();

          if (direction === -1) {
            gsap.set(track, { x: 0 });
            tween = gsap.to(track, {
              x: -distance,
              duration: 38,
              ease: "none",
              repeat: -1,
            });
          } else {
            gsap.set(track, { x: -distance });
            tween = gsap.to(track, {
              x: 0,
              duration: 38,
              ease: "none",
              repeat: -1,
            });
          }
        };

        const pause = () => tween?.timeScale(0);
        const resume = () => tween?.timeScale(1);

        createAnimation();

        const resizeObserver = new ResizeObserver(createAnimation);
        resizeObserver.observe(firstSet);
        row.addEventListener("mouseenter", pause);
        row.addEventListener("mouseleave", resume);
        row.addEventListener("focusin", pause);
        row.addEventListener("focusout", resume);

        cleanups.push(() => {
          resizeObserver.disconnect();
          row.removeEventListener("mouseenter", pause);
          row.removeEventListener("mouseleave", resume);
          row.removeEventListener("focusin", pause);
          row.removeEventListener("focusout", resume);
          tween?.kill();
        });
      });

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>(".technology-marquee-reveal"),
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-10  lg:pb-20 lg:pt-10"
    >
      {/* <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 ">
       
          <p className="flex items-center  
            mb-5
            text-[22px]
            font-medium
            uppercase
            leading-[1.4]
            tracking-[0.035em]
            md:mb-5
            max-sm:mb-[19px]
            max-sm:text-[11px]">
            Technology areas
          </p>
         
       
      </div> */}

      <div className="mt-5 sm:mt-10 lg:mt-10">
        {technologyGroups.map((group, rowIndex) => (
          <div
            key={group.title}
            ref={(element) => {
              if (element) rowsRef.current[rowIndex] = element;
            }}
            className="technology-marquee-reveal relative overflow-hidden  py-1 sm:py-9 lg:py-4"
          >
            

            <div className="technology-marquee-track flex w-max will-change-transform">
              {[0, 1].map((setIndex) => (
                <div
                  key={setIndex}
                  aria-hidden={setIndex === 1}
                  className="technology-marquee-set flex shrink-0 items-center gap-x-4 whitespace-nowrap pr-5 sm:gap-x-14 sm:pr-14 lg:gap-x-5 lg:pr-10"
                >
                  {group.items.map((item) => (
                    <div key={`${item}-${setIndex}`} className="flex shrink-0 items-center gap-5 sm:gap-7">
                    
                      <span className="font-sans text-3xl font-normal leading-snug tracking-[-0.055em] text-[#101827] sm:text-4xl lg:text-5xl">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
        {/* <div className="border-t border-[#8491a8]/30" /> */}
      </div>
    </section>
  );
}


function ExpertiseCard({
  domain,
  index,
}: {
  domain: ExpertiseDomain;
  index: number;
}) {
  const visual = expertiseImageMap[domain.title];

  return (
    <Link
      href={domain.href}
      data-expertise-card
      style={
        {
          "--card-hover-color": visual?.hoverColor ?? "#536fce",
        } as CSSProperties
      }
      className="
        group relative isolate flex h-full min-h-[440px]
        flex-col overflow-hidden rounded-[22px]
        bg-[#f0eee9] text-[#252525]
        outline-none transition-transform duration-300
        hover:-translate-y-1
        focus-visible:ring-2 focus-visible:ring-[#536fce]
        focus-visible:ring-offset-4
        motion-reduce:transform-none
        sm:min-h-[480px]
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
          group-focus-visible:scale-y-100
          motion-reduce:transition-none
        "
        style={{ backgroundColor: "var(--card-hover-color)" }}
      />

      {/* Card content */}
      <div className="relative z-10 flex flex-1 flex-col p-4 sm:p-5">

        {/* Landscape image */}
        <div className="relative mb-6 aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-[#e3e0d8]">
          {visual && (
            <Image
              src={visual.image}
              alt={visual.imageAlt}
              fill
              sizes="
                (max-width: 639px) 100vw,
                (max-width: 1023px) 50vw,
                50vw
              "
              className="
                object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-[1.04]
                motion-reduce:transition-none
              "
            />
          )}

          {/* Image overlay */}
          <div className="absolute inset-0 bg-black/[0.04] transition-colors duration-500 group-hover:bg-transparent" />

          {/* Card number */}
          <span className="absolute left-4 top-4 text-xs font-medium tracking-[0.12em] text-white drop-shadow-md">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Expertise label */}
        <p className="mb-5
            text-[12px]
            font-medium
            uppercase
            leading-[1.4]
            tracking-[0.035em]
            md:mb-5
            max-sm:mb-[19px]
            max-sm:text-[11px] transition-colors duration-500 group-hover:text-black">
          {domain.title}
        </p>

        {/* Description */}
        <p
          className="
            mt-2 max-w-[620px]
            text-base leading-7 text-[#101827] sm:text-lg sm:leading-8
            transition-colors duration-500
            group-hover:text-black
          "
        >
          {domain.description}
        </p>
      </div>

      {/* Explore interaction */}
      <div className="relative z-10 flex h-[62px] items-center justify-between px-4 text-[#252525] transition-colors duration-500 group-hover:text-black sm:px-5">
        <span className="text-sm font-normal sm:text-base">
          Explore expertise
        </span>

        <span className="flex h-8 w-8 items-center justify-center">
          <ArrowRight
            size={22}
            strokeWidth={1.5}
            className="
              transition-transform duration-300
              group-hover:translate-x-1.5
              group-focus-visible:translate-x-1.5
              motion-reduce:transition-none
            "
          />
        </span>
      </div>
    </Link>
  );
}

export default function ExpertisePage() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] =
    useState<ExpertiseCategory>("AI Engineering");

  const activeDomains = expertiseDomains.filter(
    (domain) => domain.category === activeCategory
  );

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const ctx = gsap.context(() => {
      const hero = gsap.timeline();

      hero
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
          "-=0.3"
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
        .toArray<HTMLElement>("[data-expertise-card]")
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
  }, [activeCategory]);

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
            max-sm:text-[11px]"
          >
            Expertise
           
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
           
              Building smarter technology for real-world challenges.
             
           
          </h1>

          <p
            data-hero-copy
            className="mt-8 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8"
          >
           Bringing AI, machine learning, computer vision and automation together to solve real-world business challenges
          </p>

          <div data-hero-cta className="mt-9">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#101827] px-7 py-4 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              Talk to our team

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

      <section className="bg-white px-5 pb-28 sm:px-8 sm:pb-36 lg:px-12 lg:pb-20">
        <div
          data-reveal
          className="mx-auto max-w-[1600px]  pt-20"
        >
          <div className="">
           

            <div>
              <h2 className="max-w-5xl text-3xl font-normal leading-[1.05] tracking-[-0.05em] sm:text-4xl md:text-5xl lg:text-[62px]">
               Beyond the model: AI built for the real world.
              </h2>

              <p className="mt-7 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
Turning it into a reliable product takes much more. We bring together the right data, smart workflows, and seamless design so AI works effortlessly for your users.              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TECHNICAL VISUAL
      ============================================================ */}
<section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 lg:pb-10">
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
</section>
      {/* ============================================================
          EXPERTISE DOMAINS
      ============================================================ */}

      <section className="bg-white px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:pb-30">
        <div className="mx-auto max-w-[1600px]">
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
              The capabilities behind intelligent products.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
              Choose a technical domain to explore how we approach
              the problem, architecture, implementation and
              evaluation.
            </p>
          </div>

          {/* category switcher */}
          <div
            data-reveal
            className="mb-14 flex flex-wrap gap-2"
          >
            {(
              [
                "AI Engineering",
                "Advanced Systems",
              ] as ExpertiseCategory[]
            ).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-3 text-[10px] font-medium uppercase tracking-[0.14em] transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#101827] bg-[#101827] text-white"
                    : "border-black/10 bg-white text-[#737b85] hover:border-black/25 hover:text-[#101827]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        
<div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-3 lg:gap-7">
  {activeDomains.map((domain, index) => (
    <ExpertiseCard
      key={domain.href}
      domain={domain}
      index={index}
    />
  
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW WE THINK
      ============================================================ */}

<section className="bg-white px-5 pb-5 pt-5 sm:px-8 lg:px-12 lg:py-20">
  <div className="mx-auto max-w-[1600px]">

    {/* Section heading */}
    <div data-reveal className="mb-14 max-w-4xl">
      <h2 className="mt-5 text-3xl font-normal leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-6xl">
        How Mentoroid Thinks?
      </h2>
    </div>

    {/* Principles grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      {principles.map((principle, index) => (
        <div
          key={principle.number}
          data-card
          className={`
           
            px-5 py-8
            sm:px-7 sm:py-10
            lg:px-8 lg:py-10
            ${index % 2 === 0 ? "lg:-translate-y-5" : "lg:translate-y-5"}
          `}
        >
          {/* Number */}
          <span className="text-[86px] font-medium tracking-[-0.001em] text-[#29443b]">
            {principle.number}
          </span>

          {/* Title */}
          <h3 className="mt-12 font-sans text-2xl font-normal leading-snug tracking-[-0.035em] text-[#101827] md:text-[2rem] lg:text-3xl lg:leading-[1.2]">
            {principle.title}
          </h3>

          {/* Description */}
          <p className="mt-4 max-w-[320px] text-sm leading-7 text-[#101827] sm:text-md sm:leading-6">
            {principle.description}
          </p>
        </div>
      ))}
    </div>

  </div>
</section>


      {/* ============================================================
          TECHNOLOGY AREAS
      ============================================================ */}

      <TechnologyAreas />

      {/* ============================================================
          CTA
      ============================================================ */}

       <section
   
      className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-20"
    >
      <div className="relative isolate flex rounded-2xl min-h-[300px] items-center justify-center overflow-hidden bg-[#163b31] px-5 py-16 text-center text-white sm:min-h-[360px] sm:py-20 lg:min-h-[660px]">
        {/* Background image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-contain bg-center"
          style={{
            backgroundImage: "url('/assets/cta/expertisescta.webp')",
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

function SystemNode({
  className,
  icon,
  title,
  description,
}: {
  className: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className={`absolute z-10 w-[125px] rounded-2xl border border-white/80 bg-white/90 p-4 text-center shadow-[0_20px_60px_rgba(40,60,90,0.1)] backdrop-blur-sm sm:w-[155px] sm:p-5 ${className}`}
    >
      <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#edf3f9] text-[#426aab]">
        {icon}
      </div>

      <p className="mt-3 text-xs font-medium text-[#101827] sm:text-sm">
        {title}
      </p>

      <p className="mt-1 text-[8px] uppercase tracking-[0.13em] text-[#8a919a]">
        {description}
      </p>
    </div>
  );
}