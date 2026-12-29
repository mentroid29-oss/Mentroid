"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowUpRight,
  Headphones,
  UserRoundSearch,
  MessageCircle,
  TrendingUp,
  Workflow,
  BookOpen,
  Cpu,
  Boxes,
  GitBranch,
  Database,
  ShieldCheck,
  Bot,
  FileSearch,
  Users,
  CircleCheck ,
  type LucideIcon,
} from "lucide-react";

import type { SolutionData } from "@/data/solutions/solutions";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  solution: SolutionData;
};

/* =========================================================
   ICON MAP
========================================================= */

const iconMap: Record<string, LucideIcon> = {
  Headphones,
  UserRoundSearch,
  MessageCircle,
  TrendingUp,
  Workflow,
  BookOpen,
  Cpu,
  Boxes,
  GitBranch,
  Database,
  ShieldCheck,
  Bot,
  FileSearch,
  Users,
};

function getIcon(icon?: string): LucideIcon {
  if (!icon) return Cpu;

  return iconMap[icon] ?? Cpu;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function SolutionUseCases({
  solution,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  /* =======================================================
     GSAP REVEAL
  ======================================================= */

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const intro = section.querySelector(
        ".solution-usecases-intro"
      );

      const cards = section.querySelectorAll(
        ".solution-usecase-card"
      );

      if (intro) {
        gsap.fromTo(
          intro,
          {
            y: 50,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: intro,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        cards,
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cards[0],
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="use-cases"
      className="relative overflow-hidden bg-white text-[#101827]"
    >
      {/* ===================================================
          INTRO
      =================================================== */}

      <div
        className="
          solution-usecases-intro
          mx-auto
          max-w-[1100px]
          px-5
          pt-10
          text-center
          sm:px-8
          sm:pt-10
          lg:pt-20
        "
      >
        {/* EYEBROW */}

        <p
          className="
            mb-6
             mt-7
                 text-[12px]
            font-medium
            uppercase
            leading-[1.4]
            tracking-[0.035em]

            md:mb-5

            max-sm:mb-[19px]
            max-sm:text-[11px]
          "
        >
          {"Use Cases"}
        </p>

        {/* TITLE */}

        <h2
          className="
            mx-auto
            max-w-[1100px]
             font-sans
                text-2xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-black

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]
          "
        >
          {solution.useCases.title}
        </h2>

        {/* DESCRIPTION */}

        <p
          className="
            mx-auto
            mt-7
            max-w-[720px]
            text-[16px]
            leading-[1.7]
            text-[#101827]
            sm:text-[18px]
            sm:leading-8
          "
        >
          {solution.useCases.description}
        </p>
      </div>

      {/* ===================================================
          CARDS
      =================================================== */}

      <div
        className="
          mx-auto
          max-w-[1500px]
          px-5
          pb-24
          pt-16
          sm:px-8
          sm:pb-28
          sm:pt-20
          lg:px-12
          lg:pb-36
          lg:pt-15
        "
      >
        <div
          className="
            grid
            grid-cols-1
            gap-x-8
            gap-y-16
            md:grid-cols-2
            lg:grid-cols-3
            lg:gap-x-9
            lg:gap-y-20
          "
        >
          {solution.useCases.items.map((item) => {
            const Icon = getIcon(item.icon);

            return (
              <article
                key={`${item.number}-${item.title}`}
                className="
                  solution-usecase-card
                  group
                  min-w-0
                "
              >
                {/* =================================================
                    ICON AREA
                ================================================= */}

                <div
                  className="
                    relative
                    flex
                    aspect-[5/2]
                    w-full
                    items-end
                    justify-start
                    overflow-hidden
                    rounded-[10px]
                   
                    transition-all
                    duration-500
                   
                    
                  "
                >
                  {/* LARGE ICON */}

                  <Icon
                    size={86}
                    strokeWidth={1.15}
                    className="
                      text-[#29443B]
                      transition-all
                      duration-500
                      group-hover:scale-110
                      group-hover:-translate-y-1
                    "
                  />

                 
                 
                </div>

                {/* =================================================
                    TITLE
                ================================================= */}

                <h3
                  className="
                    mt-7
                    max-w-[430px]
                    text-[clamp(1.35rem,2vw,1.75rem)]
                    font-normal
                    leading-[1.1]
                    tracking-[-0.035em]
                    text-black
                  "
                >
                  {item.title}
                </h3>

              

                {/* =================================================
                    POINTS
                ================================================= */}

                {item.points &&
                  item.points.length > 0 && (
                    <ul
                      className="
                        mt-6
                        space-y-3
                      "
                    >
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="
                            flex
                            items-start
                            gap-3
                            text-[14px]
                            leading-[1.55]
                            text-[#101827]
                            lg:text-[16px]
                            sm:text-[13px]
                            
                          "
                        >
                          {/* CHECK / DOT */}

                         <CircleCheck
  size={17}
  strokeWidth={1.6}
  className="
    mt-[1px]
    shrink-0
    text-[#29443B]
  "
/>

                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}