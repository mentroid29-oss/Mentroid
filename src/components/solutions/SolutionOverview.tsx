"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { SolutionData } from "@/data/solutions/solutions";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  solution: SolutionData;
};

export default function SolutionOverview({ solution }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".overview-reveal",
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        ".overview-image",
        {
          opacity: 0,
          y: 60,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white text-[#101827]"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-25 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.82fr] lg:gap-24">
          
          {/* LEFT — EXISTING CONTENT */}
          <div>
           

            <p
              className="
                overview-reveal
               max-w-[690px]
                font-sans
                text-xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]
                md:text-[2.8rem]
                lg:text-2xl
                lg:leading-[1.25]
               
                
              "
            >
              {solution.overview.description}
            </p>
          </div>

          {/* RIGHT — IMAGE */}
          <div className="overview-image relative w-full overflow-hidden">
            <div className="relative aspect-[3/2] rounded-[10px] w-full overflow-hidden bg-black">
              <Image
                src="/assets/solutions/bg.webp"
                alt="Abstract digital visualization representing AI technology"
                fill
                sizes="
                  (max-width: 1024px) 100vw,
                  42vw
                "
                className="object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}