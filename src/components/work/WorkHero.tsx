"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function WorkHero() {
  return (
    <section className="relative overflow-hidden text-[#101827]">
      <div
        className="
          relative z-10 mx-auto flex min-h-[90vh] max-w-[1600px]
          flex-col px-5 pb-16 pt-32
          sm:px-8 sm:pt-36
          lg:px-22 lg:pt-30
        "
      >
        {/* =========================================
            EXISTING WORK HERO
        ========================================= */}

        <div
          className="
            grid gap-12 pt-12
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-20 lg:pt-20
          "
        >
          {/* LEFT */}
          <div>
           

            <h1
              className="
                mx-auto
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]
                md:text-[2.8rem]
                lg:text-7xl
                lg:leading-[1.25]
              "
            >
              Explore selected AI
              <br className="hidden sm:block" />
              {" "}and software projects.
            </h1>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col justify-end lg:pb-3">
            <p
              className="
                max-w-xl
                text-base
                leading-7
                text-[#101827]
                sm:text-lg
                sm:leading-8
              "
            >
              These portfolio projects show different applications of AI,
              machine learning and software interfaces. Open a project to
              understand its focus and the features described in the
              published portfolio.
            </p>

            <div className="solution-hero-actions mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact/?topic=COM03"
                className="
                  group
                  mt-8
                  inline-flex
                  items-center
                  gap-3
                  border-b
                  border-black/30
                  pb-1.5
                  text-[14px]
                  font-medium
                  transition-all
                  duration-300
                  hover:border-black
                "
              >
                Discuss a similar project

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>
            </div>
          </div>
        </div>

        {/* =========================================
            WORK VIDEO CONTENT
            Added into the SAME HERO section
        ========================================= */}

        <div
          className="
            mt-20
            w-full
            sm:mt-24
            lg:mt-32
          "
        >
          <div
            className="
              group relative mx-auto
              max-w-[1660px]
              overflow-hidden
              rounded-[14px]
              bg-[#171717]
              aspect-[4/3]
              sm:aspect-[16/9]
              lg:aspect-[16/8]
              xl:aspect-[16/7.5]
            "
          >
            {/* VIDEO */}

            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="
                absolute inset-0
                h-full w-full
                object-cover
                transition-transform
                duration-[1400ms]
                ease-out
                group-hover:scale-[1.015]
              "
            >
              <source
                src="/assets/work/workvideo.webm"
                type="video/webm"
              />
            </video>

            {/* DARK OVERLAY */}

            <div className="absolute inset-0 bg-black/25" />

            {/* CENTER CONTENT */}

            <div
              className="
                absolute inset-0
                z-10
                flex items-center justify-center
                px-6
                sm:px-10
                md:px-16
                lg:px-20
              "
            >
              <div className="w-full max-w-[900px] text-center">

                {/* MAIN TEXT */}

                <h2
                  className="
                    mx-auto
                    max-w-[850px]
                    font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-white
                md:text-[2.8rem]
                lg:text-6xl
                lg:leading-[1.25]
                  "
                >
                  Built around real problems.
                  <br className="hidden sm:block" />
                  Designed for real-world work.
                </h2>

                {/* META */}

                <div
                  className="
                    mt-7
                    flex
                    flex-wrap
                    items-center
                    justify-center
                    gap-x-5
                    gap-y-2
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.08em]
                    text-white/60
                    sm:mt-8
                    sm:text-[11px]
                  "
                >
                  <span>AI</span>
                  <span>Machine Learning</span>
                  <span>Software</span>
                  <span>Automation</span>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}