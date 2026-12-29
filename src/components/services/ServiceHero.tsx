"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ServiceData } from "@/data/services/services";
import Partners from "../sections/Partners";

type Props = {
  service: ServiceData;
};

export default function ServiceHero({ service }: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".service-hero-eyebrow", {
        y: 30,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".service-hero-title-line",
          {
            yPercent: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
          },
          "-=0.35"
        )
        .from(
          ".service-hero-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.55"
        )
        .from(
          ".service-hero-actions",
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.45"
        )
        .from(
          ".service-hero-image",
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

  const titleLines = service.hero.title.split("\n");

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-[#f0eee9] text-[#101827] "
       style={{
  backgroundImage:
    "url('/assets/services/hero-bg.webp')",
  backgroundSize: "cover",
  backgroundPosition: "center right",
  backgroundRepeat: "no-repeat",
}}
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
  {/* <video
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    aria-hidden="true"
    className="
      absolute
      inset-0
      h-full
      w-full
      object-cover
      object-center
    "
  >
    <source
      src="/assets/services/hero-bg.webm"
      type="video/webm"
    />
  </video> */}

  {/* Readability overlay */}
  {/* <div className="absolute inset-0 bg-white/22" /> */}
</div>
       <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-[1600px] flex-col px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-22  lg:pt-40 ">
      

        <div className="grid gap-12 pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:pt-20">
          {/* Title */}
          <div>
            <h1 className="max-w-[1200px] 
              
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-black

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]
              "
            >
              {titleLines.map((line, index) => (
                <span key={index} className="block overflow-hidden">
                  <span className="service-hero-title-line block">
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* Description */}
          <div className="flex flex-col justify-end lg:pb-3">
            <p className="service-hero-description max-w-xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
              {service.hero.description}
            </p>

            <div className="service-hero-actions mt-8 flex flex-wrap gap-3">
              <Link
                href="#enquiry"
                className="group inline-flex items-center gap-3 rounded-full bg-[#0B2B26] px-6 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                {service.hero.primaryCta}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="#capabilities"
                className="inline-flex items-center gap-3 rounded-full border border-black/15 px-6 py-3.5 text-sm font-medium text-black transition-colors hover:border-black/30"
              >
                {service.hero.secondaryCta}

                <ArrowDownRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        {service.hero.image && (
          <div className="service-hero-image relative mt-14 aspect-[4/3]
          sm:aspect-[16/9]
          lg:aspect-[16/8]
          xl:aspect-[16/7.5] min-h-[300px] rounded-[10px] overflow-hidden bg-[#edf2f8] sm:mt-20 lg:mt-28 ">
            <Image
              src={service.hero.image.src}
              alt={service.hero.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8">
              <span className="rounded-full border border-white/30 bg-black/10 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {service.shortName}
              </span>

             
            </div>
          </div>
        )}
        <Partners/>
      </div>
    </section>
  );
}