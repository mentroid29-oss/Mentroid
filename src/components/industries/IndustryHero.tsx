"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

import type { IndustryPageData } from "@/data/industries/industries";
import { industryMedia } from "@/data/industries/IndustriesMedia";
import Partners from "../sections/Partners";

type Props = {
  data: IndustryPageData;
};

export default function IndustryHero({ data }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".industry-hero-media", {
        scale: 1.06,
        opacity: 0,
        duration: 1.2,
      })
        .from(
          ".industry-hero-eyebrow",
          {
            y: 25,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.65",
        )
        .from(
          ".industry-hero-title",
          {
            y: 55,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.45",
        )
        .from(
          ".industry-hero-intro",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        )
        .from(
          ".industry-hero-actions",
          {
            y: 25,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.45",
        )
        .from(
          ".industry-hero-meta",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-3 pb-5 pt-24 sm:px-5 sm:pb-6 sm:pt-28 md:px-7 md:pt-32 lg:px-10 lg:pt-36 xl:px-12 2xl:px-6 bg-white"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="industry-hero-media relative min-h-[calc(100svh-120px)] overflow-hidden rounded-[14px] bg-[#171717] sm:min-h-[760px] lg:min-h-[720px] xl:min-h-[760px]">
          {/* ─────────────────────────────────────
              MEDIA
          ───────────────────────────────────── */}

          {data.heroVideo ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={data.heroImage}
            >
              <source src={data.heroVideo} type="video/mp4" />
            </video>
          ) : data.heroImage ? (
            <img
              src={data.heroImage}
              alt={`${data.name} — Mentoroid`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-[#202020]" />
          )}

          {/* ─────────────────────────────────────
              READABILITY TREATMENT
          ───────────────────────────────────── */}

         <div
  className="
    pointer-events-none
    absolute
    inset-0
    bg-gradient-to-t
    from-black
    via-black/55
    to-transparent
  "
/>

         

          {/* ─────────────────────────────────────
              MAIN CONTENT
          ───────────────────────────────────── */}

          <div className="absolute inset-x-0 bottom-0">
            <div className="px-6 pb-6 sm:px-9 sm:pb-9 md:px-12 md:pb-12 lg:px-14 lg:pb-14 xl:px-16 xl:pb-16">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
                {/* LEFT */}
                <div className="max-w-[1050px]">
                  <h2   className="max-w-[1220px]
   font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-white

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]">
                    {data.name}
                  </h2>

                  <p className="industry-hero-intro mt-6 max-w-[880px] text-[14px] font-[450]  leading-[1.6]
                tracking-[-0.02em] text-white sm:mt-7 sm:text-[15px] md:text-[18px] lg:mt-2">
                    {data.title}
                  </p>
                   <div className="industry-hero-actions mt-7 flex flex-wrap gap-3 sm:mt-8">
  <Link
    href={`/industries/${data.slug}/#applications`}
    className="group flex min-w-[190px] items-center justify-between gap-8 border border-white/25 bg-black/25 px-5 py-4 text-[11px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-[#202020]"
  >
    <span>Explore solutions</span>

    <ArrowUpRight
      size={15}
      strokeWidth={1.5}
      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </Link>

  <Link
    href={data.cta.href}
    className="group flex min-w-[190px] items-center justify-between gap-8 bg-white px-5 py-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#202020] transition-colors duration-300 hover:bg-[#f0eee9]"
  >
    <span>Start a project</span>

    <ArrowUpRight
      size={15}
      strokeWidth={1.5}
      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </Link>
</div>
                </div>
              </div> 
            </div>
          </div>
        </div>
        <Partners/>
      </div>
    </section>
  );
}