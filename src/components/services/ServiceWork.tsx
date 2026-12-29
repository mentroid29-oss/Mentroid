"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ServiceData } from "@/data/services/services";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  service: ServiceData;
};

export default function ServiceWork({ service }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".service-work-card");

      gsap.fromTo(
        items,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        bg-transparent
        py-18
        lg:py-20
        !pt-8
        !pb-10
        md:!pt-10
      "
    >
      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[1472px]
          px-6
        "
      >
        {/* =====================================================
            INTRO
        ===================================================== */}

        <div
          className="
               max-w-[1472px]
            mx-auto
            mb-10
            flex
            max-w-3xl
            flex-col
            items-center
            justify-center
            text-center

            md:mb-20
            md:mt-12

            !mb-10
          "
        >
          <div className="flex flex-col">

            {/* EYEBROW */}

            {/* <div
              className="
                mb-5
                text-xs
                leading-6
                tracking-[1px]
                uppercase
                font-mono
                text-[#525252]
              "
            >
              <span>SELECTED WORK</span>
            </div> */}

            {/* TITLE */}

            <h2
              className="
         
                font-sans
                text-2xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]
              "
            >
              Work that turns ideas into impact.
            </h2>

            {/* DESCRIPTION */}

            <p
           className="mt-6 max-w-[610px] mx-auto text-[18px] leading-7 text-[#101827] sm:mt-7 sm:text-[18px] sm:leading-[1.8]">
              Explore intelligent products, applications and digital
              experiences we've built to solve real business problems.
            </p>

          </div>
        </div>

        {/* =====================================================
            WORK
        ===================================================== */}

        <div className="relative z-0">

          {/* Subtle background layer — same idea as reference */}

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              -top-[80%]
              -bottom-[20%]
              opacity-30
            "
          />

          {/* ===================================================
              CARDS
          =================================================== */}

          <div className="overflow-x-hidden">

            <div
              className="
                grid
                 mt-10
                w-full
                grid-cols-1
                gap-x-6
                gap-y-16

                md:grid-cols-2

                lg:max-w-[1010px]
              "
            >
              {service.work.map((project, index) => (
                <Link
                  key={`${project.title}-${index}`}
                  href={project.href || "#"}
                  className="
                    service-work-card
                    group
                    block
                    w-full
                    opacity-0
                  "
                >
                  {/* =================================================
                      IMAGE
                  ================================================= */}

                  <div
                    className="
                      relative
                         mt-10
                      z-10
                      aspect-[389/243]
                      w-full
                      overflow-hidden
                      rounded-lg
                      bg-black
                    "
                  >
                    {project.image ? (
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        loading="lazy"
                        sizes="
                          (max-width: 767px) 100vw,
                          493px
                        "
                        className="
                          h-full
                          w-full
                          rounded-lg
                          object-cover

                          transition-transform
                          duration-700
                          ease-[cubic-bezier(0.16,1,0.3,1)]

                          group-hover:scale-[1.035]
                        "
                      />
                    ) : (
                      <div
                        className="
                          flex
                          h-full
                          w-full
                          items-center
                          justify-center
                          bg-[#f3f3f3]
                        "
                      >
                        <span
                          className="
                            font-mono
                            text-[10px]
                            uppercase
                            tracking-[0.15em]
                            text-black/30
                          "
                        >
                          Mentoroid / Project
                        </span>
                      </div>
                    )}
                  </div>

                  {/* =================================================
                      PROJECT INFORMATION
                  ================================================= */}

                  <div
                    className="
                      relative
                      z-20
                      pt-6
                    "
                  >

                    {/* CATEGORY */}

                    <p
                      className="
                        text-sm
                        font-medium
                        leading-[1.71]
                        text-[#8c5d95]
                      "
                    >
                      {project.category}
                    </p>

                    {/* TITLE */}

                    <h3
                      className="
                        mt-1
                        line-clamp-2
                        font-sans
                        text-2xl
                        font-normal
                        leading-[1.33]
                        tracking-[-0.025em]
                        text-black
                      "
                    >
                      {project.title}
                    </h3>

                  </div>
                </Link>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}