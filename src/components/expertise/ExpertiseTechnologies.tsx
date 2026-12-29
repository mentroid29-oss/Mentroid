"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ExpertisePage } from "@/data/expertise/expertise";

gsap.registerPlugin(ScrollTrigger);

type TechnologyGroup = {
  title: string;
  items: string[];
};

type ExpertiseTechnologiesProps = {
  expertise: ExpertisePage;
};

const technologyLogos: Record<string, string> = {
  "Next.js":
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/nextdotjs.svg",
  React:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/react.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/typescript.svg",
  "Node.js":
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/nodedotjs.svg",
  Python:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/python.svg",
  PyTorch:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/pytorch.svg",
  TensorFlow:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/tensorflow.svg",
  NumPy:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/numpy.svg",
  Pandas:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/pandas.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/javascript.svg",
  Docker:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/docker.svg",
  AWS:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/amazonaws.svg",
  PostgreSQL:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/postgresql.svg",
  MongoDB:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/mongodb.svg",
  MySQL:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/mysql.svg",
  Redis:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/redis.svg",
  "Hugging Face":
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/huggingface.svg",
  OpenAI:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/openai.svg",
  Anthropic:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/anthropic.svg",
  LangChain:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/langchain.svg",
  GitHub:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/github.svg",
  Vercel:
    "https://cdn.jsdelivr.net/npm/simple-icons@16.39.0/icons/vercel.svg",
};

export default function ExpertiseTechnologies({
  expertise,
}: ExpertiseTechnologiesProps) {
  const technicalStack = expertise.technicalStack;

  const sectionRef = useRef<HTMLElement | null>(null);
  const rowsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const rows = rowsRef.current;

      rows.forEach((row, index) => {
        if (!row) return;

        const track = row.querySelector(
          ".technology-marquee-track"
        ) as HTMLElement | null;

        if (!track) return;

        const items = Array.from(
          track.querySelectorAll(".technology-marquee-set")
        ) as HTMLElement[];

        if (items.length < 2) return;

        const firstSet = items[0];

        const getDistance = () => firstSet.offsetWidth;

        const direction = index % 2 === 0 ? -1 : 1;

        gsap.set(track, {
          x: direction === -1 ? 0 : -getDistance(),
        });

        const createAnimation = () => {
          const distance = getDistance();

          gsap.killTweensOf(track);

          if (direction === -1) {
            gsap.set(track, { x: 0 });

            gsap.to(track, {
              x: -distance,
              duration: 38,
              ease: "none",
              repeat: -1,
              overwrite: true,
            });
          } else {
            gsap.set(track, { x: -distance });

            gsap.to(track, {
              x: 0,
              duration: 38,
              ease: "none",
              repeat: -1,
              overwrite: true,
            });
          }
        };

        createAnimation();

        const resizeObserver = new ResizeObserver(() => {
          createAnimation();
        });

        resizeObserver.observe(firstSet);

        row.addEventListener("mouseenter", () => {
          gsap.to(track, {
            timeScale: 0,
            duration: 0.4,
            ease: "power2.out",
          });
        });

        row.addEventListener("mouseleave", () => {
          gsap.to(track, {
            timeScale: 1,
            duration: 0.5,
            ease: "power2.out",
          });
        });

        return () => {
          resizeObserver.disconnect();
        };
      });

     
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white pb-10 sm:py-28 lg:pt-0"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* HEADER */}

        {/* <div className="technology-reveal max-w-[850px]">
          <p
            className="
              font-sans
              text-3xl
              font-normal
              leading-snug
              tracking-[-0.065em]
              text-[#17191c]
              md:text-[2.8rem]
              lg:text-4xl
              lg:leading-[1.25]
            "
          >
            {technicalStack.eyebrow}
          </p>

          <h2
            className="
              mt-5
              max-w-[900px]
              font-sans
              text-4xl
              font-normal
              leading-[0.98]
              tracking-[-0.06em]
              text-[#101827]
              sm:text-5xl
              lg:text-[5.4rem]
              xl:text-[6.2rem]
            "
          >
            {technicalStack.title}
          </h2>

          <p
            className="
              mt-7
              max-w-[680px]
              text-base
              leading-7
              text-[#5d636b]
              sm:text-lg
              sm:leading-8
            "
          >
            {technicalStack.description}
          </p>
        </div> */}

      </div>

      {/* MARQUEE */}

      <div className="mt-20 sm:mt-24 lg:mt-32">
        {technicalStack.groups.map((group, rowIndex) => {
          /*
           * Important:
           * We render TWO identical sets.
           *
           * Set A | Set B
           *
           * When Set A moves completely away,
           * Set B is already occupying the exact same
           * position, so there is never an empty area.
           */

          const repeatedItems = [...group.items];

          return (
            <div
              key={`${group.title}-${rowIndex}`}
              ref={(el) => {
                if (el) rowsRef.current[rowIndex] = el;
              }}
              className="
                technology-marquee-row
                relative
                overflow-hidden
                py-3
                sm:py-4
                lg:py-5
              "
            >
              <div
                className="
                  technology-marquee-track
                  flex
                  w-max
                  will-change-transform
                "
              >

                {/* SET 1 */}

                <div
                  className="
                    technology-marquee-set
                    flex
                    shrink-0
                    items-center
                    gap-x-12
                    whitespace-nowrap
                    pr-12
                    sm:gap-x-16
                    sm:pr-16
                    lg:gap-x-20
                    lg:pr-20
                  "
                >
                  {repeatedItems.map((technology, index) => {
                    const logo = technologyLogos[technology];

                    return (
                      <div
                        key={`${technology}-${index}-1`}
                        className="
                          flex
                          shrink-0
                          items-center
                          gap-3
                        "
                      >
                        {logo && (
                          <img
                            src={logo}
                            alt=""
                            aria-hidden="true"
                            className="
                              h-8
                              w-8
                              object-contain
                              opacity-75
                              grayscale
                              sm:h-9
                              sm:w-9
                              lg:h-10
                              lg:w-10
                            "
                          />
                        )}

                        <span
                          className="
                            font-sans
                            text-3xl
                            font-normal
                            leading-snug
                            tracking-[-0.065em]
                            text-[#17191c]
                            md:text-[2.8rem]
                            lg:text-5xl
                            lg:leading-[1.25]
                            transition-colors
                            duration-300
                          "
                        >
                          {technology}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* EXACT DUPLICATE SET */}

                <div
                  className="
                    technology-marquee-set
                    flex
                    shrink-0
                    items-center
                    gap-x-12
                    whitespace-nowrap
                    pr-12
                    sm:gap-x-16
                    sm:pr-16
                    lg:gap-x-20
                    lg:pr-20
                  "
                  aria-hidden="true"
                >
                  {repeatedItems.map((technology, index) => {
                    const logo = technologyLogos[technology];

                    return (
                      <div
                        key={`${technology}-${index}-2`}
                        className="
                          flex
                          shrink-0
                          items-center
                          gap-3
                        "
                      >
                        {logo && (
                          <img
                            src={logo}
                            alt=""
                            aria-hidden="true"
                            className="
                              h-8
                              w-8
                              object-contain
                              opacity-75
                              grayscale
                              sm:h-9
                              sm:w-9
                              lg:h-10
                              lg:w-10
                            "
                          />
                        )}

                        <span
                          className="
                            font-sans
                            text-3xl
                            font-normal
                            leading-snug
                            tracking-[-0.065em]
                            text-[#17191c]
                            md:text-[2.8rem]
                            lg:text-5xl
                            lg:leading-[1.25]
                          "
                        >
                          {technology}
                        </span>
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}