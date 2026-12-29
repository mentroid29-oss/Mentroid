"use client";

import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

import type { IndustryPageData } from "@/data/industries/industries";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  data: IndustryPageData;
};

const hoverColors = ["#8a7b5f", "#4f8a94", "#b38c7b"];

export default function IndustryApplications({ data }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  // FIX:
  // Cards are <article> elements, not <div> elements.
  // HTMLElement also allows the ref to safely receive the article element.
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) return;

      /* =========================================================
         SECTION HEADING REVEAL
      ========================================================= */

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          {
            y: 22,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      /* =========================================================
         CARD REVEALS
      ========================================================= */

      cardsRef.current
        .filter((card): card is HTMLElement => card !== null)
        .forEach((card, index) => {
          const image = card.querySelector(
            ".story-card-image",
          ) as HTMLElement | null;

          /* -----------------------------------------------
             CARD REVEAL
          ----------------------------------------------- */

          gsap.fromTo(
            card,
            {
              y: 26,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              delay: index * 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            },
          );

          /* -----------------------------------------------
             IMAGE SCALE REVEAL
          ----------------------------------------------- */

          if (image) {
            gsap.fromTo(
              image,
              {
                scale: 1.045,
              },
              {
                scale: 1,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          }
        });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="applications"
      data-navbar-theme="light"
      className="
        w-full
        bg-white
        px-5
        py-14
        text-[#252525]
        sm:px-8
        sm:py-16
        lg:px-12
        lg:py-30
      "
    >
      <div className="mx-auto max-w-[1680px]">
        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div ref={headingRef} className="mb-9 max-w-[790px] sm:mb-12">
          <h2
            className="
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
            {data.applications.title}
          </h2>

          {data.applications.intro && (
            <p
              className="
                mt-6
                text-sm
                leading-6
                text-[#101827]
                sm:mt-8
                sm:text-[26px]
              "
            >
              {data.applications.intro}
            </p>
          )}
        </div>

        {/* =====================================================
            APPLICATION CARD GRID

        
        ====================================================== */}

        <div
          className="
            grid
            grid-cols-1
            items-stretch
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            lg:gap-7
          "
        >
          {data.applications.items.map((application, index) => {
            const applicationImage = application.image;

            const hoverColor = hoverColors[index % hoverColors.length];

            return (
              <article
                key={application.title}
                ref={(element) => {
                  // FIX:
                  // <article> is HTMLElement.
                  // Do not conditionally skip the null value.
                  cardsRef.current[index] = element;
                }}
                style={
                  {
                    "--card-hover-color": hoverColor,
                  } as CSSProperties
                }
                className="
                    group
                    relative
                    isolate
                    flex
                    h-[62vh]
                    min-h-[440px]
                    min-w-0
                    flex-col
                    overflow-hidden
                    rounded-[22px]
                    bg-[#f0eee9]
                    text-[#101827]
                    outline-none
                    transition-transform
                    duration-300
                    hover:-translate-y-1
                    focus-visible:ring-2
                    focus-visible:ring-[#536fce]
                    focus-visible:ring-offset-4
                    sm:min-h-[460px]
                    lg:h-[70vh]
                    motion-reduce:transform-none
                  "
              >
                {/* =================================================
                      ANIMATED COLOR FILL
                      Bottom → Top
                  ================================================== */}

                <span
                  aria-hidden="true"
                  className="
                      pointer-events-none
                      absolute
                      inset-0
                      z-0
                      origin-bottom
                      scale-y-0
                      transition-transform
                      duration-700
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      group-hover:scale-y-100
                      group-focus-visible:scale-y-100
                      motion-reduce:transition-none
                    "
                  style={{
                    backgroundColor: "var(--card-hover-color)",
                  }}
                />

                {/* =================================================
                      CARD CONTENT
                  ================================================== */}

                <div
                  className="
                      relative
                      z-10
                      flex
                      flex-1
                      flex-col
                      p-4
                      sm:p-5
                    "
                >
                  {/* -------------------------------------------------
                        LANDSCAPE IMAGE
                    -------------------------------------------------- */}

                  <div
                    className="
                        relative
                        mb-6
                        aspect-video
                        w-full
                        shrink-0
                        overflow-hidden
                        rounded-lg
                        bg-[#e3e0d8]
                      "
                  >
                    {applicationImage ? (
                      <Image
                        src={applicationImage}
                        alt={application.title}
                        fill
                        sizes="
                            (max-width: 639px) 100vw,
                            (max-width: 1023px) 50vw,
                            33vw
                          "
                        className="
                            story-card-image
                            object-cover
                            transition-transform
                            duration-700
                            ease-out
                            group-hover:scale-[1.04]
                            motion-reduce:transition-none
                          "
                      />
                    ) : (
                      <div
                        className="
                            story-card-image
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                            bg-[#e3e0d8]
                          "
                      >
                        <span
                          className="
                              text-[10px]
                              font-medium
                              uppercase
                              tracking-[0.12em]
                              text-black/30
                            "
                        >
                          Mentoroid
                        </span>
                      </div>
                    )}
                  </div>

                  {/* -------------------------------------------------
                        TITLE
                    -------------------------------------------------- */}

                  <p
                    className="
                      mb-5
            text-[12px]
            font-medium
            uppercase
            leading-[1.4]
            tracking-[0.035em]
            md:mb-5
            max-sm:mb-[19px]
            max-sm:text-[11px] transition-colors duration-500 group-hover:text-black
                        
                      "
                  >
                    {application.title}
                  </p>

                  {/* -------------------------------------------------
                        DESCRIPTION
                    -------------------------------------------------- */}

                  <p
                    className="
                      mt-2 max-w-[620px]
            text-base leading-7 text-[#101827] sm:text-lg sm:leading-8
            transition-colors duration-500
            group-hover:text-black
                      "
                  >
                    {application.description}
                  </p>
                </div>

                {/* =================================================
                      BOTTOM INTERACTION
                  ================================================== */}

                <div
                  className="
                      absolute
                      inset-x-0
                      bottom-0
                      z-20
                      flex
                      h-[62px]
                      items-center
                      justify-between
                      px-4
                      sm:px-5
                      text-[#252525] transition-colors duration-500 group-hover:text-black
                     
                    "
                >
                  <span
                    className="
                        text-sm
                        font-normal
                        sm:text-base
                      "
                  >
                    APPLICATION {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                      "
                  >
                    <ArrowRight
                      size={22}
                      strokeWidth={1.5}
                      className="
                          transition-transform
                          duration-300
                          group-hover:translate-x-1.5
                          group-focus-visible:translate-x-1.5
                          motion-reduce:transition-none
                        "
                    />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
