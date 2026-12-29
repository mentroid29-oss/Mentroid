"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";

import type { ExpertisePage } from "@/data/expertise/expertise";

type Props = {
  expertise: ExpertisePage;
};

export default function ExpertiseHero({
  expertise,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(
          ".expertise-hero-title-line",
          {
            yPercent: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
          },
          "-=0.35"
        )
        .from(
          ".expertise-hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.55"
        )
        .from(
          ".expertise-hero-actions",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.45"
        )
        .from(
          ".expertise-hero-image",
          {
            scale: 1.08,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.7"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const titleLines = expertise.title.split("\n");

  return (
    <section
      ref={rootRef}
      className="
        relative
        overflow-hidden
        bg-white
        text-[#101827]
        lg:pb-30
      "
      style={{
        backgroundImage:
          "url('/assets/expertise/hero-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center right",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#f0eee9]/10" />
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-[90vh]
          max-w-[1600px]
          flex-col
          px-5
          pb-16
          pt-32

          sm:px-8
          sm:pt-36

          lg:px-22
          lg:pb-20
          lg:pt-40
        "
      >
        {/* =================================================
            EYEBROW
        ================================================= */}

    
        {/* =================================================
            TITLE + DESCRIPTION
        ================================================= */}

        <div
          className="
            grid
            gap-12
            pt-8

            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-20
            lg:pt-20
          "
        >
          {/* TITLE */}

          <div>
            <h1 className="max-w-[1200px] 
              
                
              
                font-sans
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
              {titleLines.map((line, index) => (
                <span
                  key={`${line}-${index}`}
                  className="
                    block
                    overflow-hidden
                  "
                >
                  <span
                    className="
                      expertise-hero-title-line
                      block
                    "
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* DESCRIPTION + ACTIONS */}

          <div
            className="
              flex
              flex-col
              justify-end
              lg:pb-3
            "
          >
            <p
              className="
                expertise-hero-description
                max-w-xl
                text-base
                leading-7
                text-[#101827]

                sm:text-lg
                sm:leading-8
              "
            >
              {expertise.description}
            </p>

            {/* ACTIONS */}

            <div
              className="
                expertise-hero-actions
                mt-8
                flex
                flex-wrap
                gap-3
              "
            >
              {/* Primary CTA */}

              <Link
                href={expertise.heroHref}
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  bg-[#0B2B26]
                  px-6
                  py-3.5
                  text-sm
                  font-medium
                  text-white
                  transition-transform
                  duration-300
                  hover:-translate-y-0.5
                "
              >
                <span>
                  {expertise.heroCTA}
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </Link>

              {/* Secondary CTA */}

              <Link
                href="#capabilities"
                className="
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-black/15
                  px-6
                  py-3.5
                  text-sm
                  font-medium
                  text-black
                  transition-colors
                  duration-300
                  hover:border-black/30
                "
              >
                <span>
                  Explore capabilities
                </span>

                <ArrowDownRight
                  size={17}
                  strokeWidth={1.8}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* =================================================
            HERO VISUAL
        ================================================= */}

        <div
          className="
            expertise-hero-image
            relative
            mt-14
            aspect-[4/3]
            min-h-[300px]
            overflow-hidden
            rounded-[10px]
            bg-[#edf2f8]

            sm:mt-20
            sm:aspect-[16/9]

            lg:mt-28
            lg:aspect-[16/8]

            xl:aspect-[16/7.5]
          "
        >
         
<Image
  src={expertise.heroImage}
  alt={`${expertise.shortTitle} — Mentoroid`}
  fill
  loading="lazy"
  sizes="100vw"
  className="object-cover"
/>


          {/* Image overlay */}

          <div className="absolute inset-0 bg-black/10" />

          {/* Bottom metadata */}

          <div
            className="
              absolute
              bottom-5
              left-5
              right-5
              flex
              items-end
              justify-between

              sm:bottom-8
              sm:left-8
              sm:right-8
            "
          >
            <span
              className="
                rounded-full
                border
                border-white/30
                bg-black/10
                px-4
                py-2
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-white
                backdrop-blur-md
              "
            >
              {expertise.heroLabel}
            </span>

            <span
              className="
                text-xs
                font-medium
                tracking-[0.12em]
                text-white/80
              "
            >
              {expertise.number}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}