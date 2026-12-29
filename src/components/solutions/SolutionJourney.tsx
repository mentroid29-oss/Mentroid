"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CircleCheck } from "lucide-react";

import type { SolutionData } from "@/data/solutions/solutions";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  solution: SolutionData;
};
const journeyImages: Record<string, string> = {
  // 01 — 24/7 AI Customer Support
  "Understand & Retrieve":
    "/assets/solutions/joruney/01-understand-retrieve.webp",
  "Resolve & Escalate":
    "/assets/solutions/joruney/02-resolve-escalate.webp",

  // 02 — AI Lead Qualification
  "Capture & Qualify":
    "/assets/solutions/joruney/01-capture-qualify.webp",
  "Route & Act":
    "/assets/solutions/joruney/02-route-act.webp",

  // 03 — WhatsApp AI Assistant
  "Understand & Respond":
    "/assets/solutions/joruney/01-understand-respond.webp",
  "Act & Escalate":
    "/assets/solutions/joruney/02-act-escalate.webp",

  // 04 — Sales Automation
  "Capture & Organise":
    "/assets/solutions/joruney/01-capture-organise.webp",
  "Prepare & Assign":
    "/assets/solutions/joruney/02-prepare-assign.webp",

  // 05 — Business Process Automation
  "Map & Connect":
    "/assets/solutions/joruney/01-map-connect.webp",
  "Automate & Review":
    "/assets/solutions/joruney/02-automate-review.webp",

  // 06 — AI Knowledge Assistant
  "Ask & Retrieve":
    "/assets/solutions/joruney/01-ask-retrieve.webp",
  "Answer & Guide":
    "/assets/solutions/joruney/02-answer-guide.webp",

  // 07 — AI Recommendation Systems
  "Understand & Prepare":
    "/assets/solutions/joruney/01-understand-prepare.webp",
  "Recommend & Evaluate":
    "/assets/solutions/joruney/02-recommend-evaluate.webp",

  // 08 — Custom AI Platforms
  "Define & Design":
    "/assets/solutions/joruney/01-define-design.webp",
  "Build & Expand":
    "/assets/solutions/joruney/02-build-expand.webp",
};

export default function SolutionJourney({ solution }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".journey-row");

      rows.forEach((row) => {
        const image = row.querySelector(".journey-image");
        const content = row.querySelector(".journey-content");

        gsap.fromTo(
          image,
          {
            opacity: 0,
            x: row.classList.contains("lg:flex-row-reverse") ? 50 : -50,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          content,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white text-[#101827]"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-20">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="  mx-auto
            mb-10
            flex
            max-w-5xl
            flex-col
            items-center
            justify-center
            text-center

            md:mb-20
            md:mt-5

            !mb-10">
          {/* <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#101827]/45 sm:text-[11px]">
            {solution.journey.eyebrow}
          </span> */}

          <h2 className="  font-sans
                text-2xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-black

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
            {solution.journey.title}
          </h2>

          <p className="mx-auto
            mt-7
            max-w-[720px]
            text-[16px]
            leading-[1.7]
            text-[#101827]
            sm:text-[18px]
            sm:leading-8">
            {solution.journey.intro}
          </p>
        </div>

        {/* =====================================================
            JOURNEY
        ===================================================== */}

        <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28 lg:mt-36 lg:space-y-36">

          {solution.journey.steps.map((step, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={step.number}
                className={`journey-row flex flex-col gap-10 lg:items-center lg:gap-30 ${
                  isReversed
                    ? "lg:flex-row-reverse"
                    : "lg:flex-row"
                }`}
              >

                {/* =================================================
                    IMAGE
                ================================================= */}

                <div className="journey-image w-full lg:w-[50%]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f3f4f6]">

                  <img
  src={journeyImages[step.title] }
  alt={step.title}
  loading="lazy"
  decoding="async"
  className="h-full w-full object-cover"
/>

                    {/* subtle overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-black/[0.02]" />

                    {/* step number */}
                    <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                      <span className="font-mono text-[11px] tracking-[0.12em] text-white mix-blend-difference">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    CONTENT
                ================================================= */}

                <div className="journey-content w-full lg:w-[50%]">

                  <div className="max-w-[540px]">

                  

                    {/* title */}
                    <h3 className="font-sans
                text-2xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-5xl
                lg:leading-[1.25]">
                      {step.title}
                    </h3>

                    {/* description */}
                    <p className="mt-6 max-w-[460px] text-[16px] leading-[1.75] text-[#101827] sm:text-[16px]">
                      {step.description}
                    </p>

                    {/* =================================================
                        TWO POINTS
                    ================================================= */}

                    <div className="mt-8 space-y-5">

                     {step.points.map((point, pointIndex) => (
  <div
    key={`${step.number}-${pointIndex}`}
    className="flex items-start gap-3"
  >
    <CircleCheck
      size={17}
      strokeWidth={1.5}
      className="mt-[2px] shrink-0 text-[#29443b]"
    />

    <div>
      <p className="font-sans text-xl font-normal leading-snug tracking-[-0.035em] text-[#101827] sm:text-2xl lg:text-2xl lg:leading-[1.25]">
        {point.title}
      </p>

      <p className="mt-1 max-w-[400px] text-[12px] leading-[1.6] text-[#101827] sm:text-[13px] lg:text-[14px]">
        {point.description}
      </p>
    </div>
  </div>
))}
                    </div>

                 
                  </div>
                </div>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}