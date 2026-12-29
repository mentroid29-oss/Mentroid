"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import type { IndustryPageData } from "@/data/industries/industries";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  data: IndustryPageData;
};

export default function IndustryProject({ data }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  if (!data.project) return null;

  const project = data.project;

 

  return (
    <section
      ref={sectionRef}
      data-navbar-theme="light"
      className="
        relative
        w-full
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat
        px-5
        py-24
        sm:px-8
        sm:py-28
        md:px-10
        md:py-32
        lg:px-[5vw]
        lg:py-20
      "
    >
      {/* =====================================================
          BACKGROUND VIDEO
      ===================================================== */}

      <video
        className="
          pointer-events-none
          absolute
          inset-0
          h-full
          w-full
          object-cover
        "
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source
          src="/assets/industries/ind-project.webm"
          type="video/webm"
        />
      </video>

      {/* =====================================================
          OPTIONAL READABILITY LAYER
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-white/20
        "
      />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          mb-16
          w-full
          max-w-[1600px]
          sm:mb-20
          lg:mb-24
        "
      >

        {/* =====================================================
            SECTION LABEL
        ===================================================== */}

        <div
          className="
            project-reveal
            mb-16
            flex
            items-center
            gap-4
            sm:mb-20
            lg:mb-24
          "
        >
          
        </div>

        {/* =====================================================
            INTRO / PROJECT TITLE
        ===================================================== */}

        <div
          className="
            grid
            gap-10
            lg:grid-cols-[0.32fr_0.68fr]
            lg:gap-16
          "
        >

          {/* =================================================
              LEFT META
          ================================================= */}

          <div className="project-reveal">

            <div
              className="
                mb-6
                text-[14px]
                font-[450]
                uppercase
                tracking-[0.16em]
                text-[#111318]
              "
            >
               {data.name}
            </div>

            <p
              className="
                max-w-[280px]
                text-[16px]
                    font-[450]
      leading-[1.6]
      tracking-[-0.01em]
                text-[#111318]
                sm:text-[13px]
                lg:text-[16px]
              "
            >
              A selected example of Mentoroid&apos;s work within the{" "}
              {data.name.toLowerCase()} domain.
            </p>

            {/* PROJECT META */}

            <div className="mt-8 space-y-5">

              <div>
                <span
                  className="
                   mb-6
                text-[14px]
                font-[450]
                uppercase
                tracking-[0.16em]
                text-[#111318]
                  "
                >
                  Focus
                </span>

                <span
                  className="
                    mt-1
                    block
                    text-[14px]
                    font-[450]
      leading-[1.6]
      tracking-[-0.01em]
                    text-[#111318]
                    lg:text-[16px]
                  "
                >
                  AI · ML · Digital Solutions
                </span>
              </div>

              <div>
                <span
                  className="
                     mb-6
                text-[14px]
                font-[450]
                uppercase
                tracking-[0.16em]
                text-[#111318]
                  "
                >
                  Industry
                </span>

                <span
                  className="
                    mt-1
                    block
                    text-[14px]
                    font-[450]
      leading-[1.6]
      tracking-[-0.01em]
                    text-[#111318]
                     lg:text-[16px]
                  "
                >
                  {data.name}
                </span>
              </div>

              <div>
                <span
                  className="
                     mb-6
                text-[14px]
                font-[450]
                uppercase
                tracking-[0.16em]
                text-[#111318]
                  "
                >
                  Project Type
                </span>

                <span
                  className="
                    mt-1
                    block
                    max-w-[240px]
                    text-[14px]
                    font-[450]
      leading-[1.6]
      tracking-[-0.01em]
                    text-[#111318]
                     lg:text-[16px]
                  "
                >
                  AI-powered digital solution
                </span>
              </div>

            </div>
          </div>

          {/* =================================================
              RIGHT CONTENT
          ================================================= */}

          <div>

            
            <div className="project-reveal">

              <h2
                className="
                  max-w-[1200px]
                    font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-black

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]
                "
              >
                {project.name}
              </h2>

            </div>

            {/* =================================================
                DESCRIPTION + CTA
            ================================================= */}

            <div
              className="
                project-reveal
                mt-10
                grid
                gap-8
                sm:mt-14
                md:grid-cols-[1fr_auto]
                md:items-end
                md:gap-16
              "
            >

              {/* DESCRIPTION */}

              <p
                className="
                  max-w-[650px]
                 text-[14px]
                    font-[450]
      leading-[1.6]
      tracking-[-0.01em]
                  text-[#111318]
                  sm:text-[18px]
                  lg:text-[18px]
                "
              >
                {project.description}
              </p>

            

            </div>

            {/* =================================================
                PROJECT TAGS
            ================================================= */}

            <div
              className="
                project-reveal
                mt-10
                
                pt-5
                sm:mt-12
              "
            >
              <div className="flex flex-wrap gap-x-8 gap-y-3">

                {(project.tags ?? [
                  data.name,
                  "AI / ML",
                  "Digital Solution",
                ]).map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="
                      text-[14px]
                      font-medium
                      uppercase
                      tracking-[0.14em]
                      text-[#111318]
                    "
                  >
                    {tag}
                  </span>
                ))}

              </div>
                 <Link
                href={project.href}
                className="
                  group
                  flex
                  mt-12
                  w-fit
                  items-center
                  gap-3
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                  text-[#111318]
                "
              >
                <span
                  className="
                    border-b
                    border-[#111318]/30
                    pb-2
                    transition-colors
                    duration-300
                    group-hover:border-[#111318]
                  "
                >
                  Explore project
                </span> 
                 <span
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-[#111318]
                    text-white
                    transition-transform
                    duration-500
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                >
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                  />
                </span></Link>
            </div>

          </div>
        </div>

       
       

      </div>
    </section>
  );
}