"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ExpertisePage } from "@/data/expertise/expertise";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  expertise: ExpertisePage;
};

export default function ExpertiseFAQ({ expertise }: Props) {
  const items = expertise.faq;

  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  /* =====================================================
     GSAP REVEAL
  ===================================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      /* =====================================================
         HEADING REVEAL
      ===================================================== */

      gsap.fromTo(
        headingRef.current,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );

      /* =====================================================
         FAQ LIST REVEAL
      ===================================================== */

      gsap.fromTo(
        faqRef.current,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  /* =====================================================
     TOGGLE FAQ
  ===================================================== */

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) =>
      current === index ? -1 : index
    );
  };

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        px-5
        pt-20
        pb-24
        text-[#101827]

        sm:px-8
        sm:pt-24
        sm:pb-28

        md:px-10
        md:pt-28
        md:pb-32

        lg:px-12
        lg:pt-32
        lg:pb-40

        xl:px-16

        2xl:px-20
      "
    >
      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1660px]
        "
      >
        {/* =====================================================
            MAIN TWO COLUMN LAYOUT
        ===================================================== */}

        <div
          className="
            flex
            flex-col

            md:flex-row
            md:items-start
            md:gap-10

            lg:gap-16

            xl:gap-24
          "
        >

          {/* =====================================================
              LEFT — HEADING
          ===================================================== */}

          <div
            ref={headingRef}
            className="
              mb-12
              w-full

              md:mb-0
              md:w-1/2
            "
          >

            <h2
              className="
                max-w-[650px]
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
              Frequently asked
              <br />
              questions
            </h2>
          </div>

          {/* =====================================================
              RIGHT — FAQ LIST
          ===================================================== */}

          <div
            ref={faqRef}
            className="
              w-full

              md:w-1/2
            "
          >
            <ul className="w-full">
              {items.map((faq, index) => {
                const isActive =
                  activeIndex === index;

                return (
                  <li
                    key={faq.question}
                    className="
                      w-full
                      overflow-hidden
                    "
                  >
                    {/* =================================================
                        FAQ ITEM
                    ================================================= */}

                    <div
                      className="
                        w-full
                        border-t
                        border-[#202020]
                        bg-no-repeat
                        pt-2
                        transition-colors
                        duration-300
                      "
                      style={{
                        borderTopColor:
                          "transparent",

                        backgroundImage:
                          "linear-gradient(90deg, #FF765F 0%, #D66F9C 50%, #536FCE 100%)",

                        backgroundSize:
                          "100% 2px",

                        backgroundPosition:
                          "top",
                      }}
                    >
                      {/* =================================================
                          QUESTION BUTTON
                      ================================================= */}

                      <button
                        type="button"
                        onClick={() =>
                          toggleFAQ(index)
                        }
                        aria-expanded={
                          isActive
                        }
                        className="
                          flex
                          w-full
                          cursor-pointer
                          items-center
                          justify-between
                          gap-6
                          border-none
                          bg-transparent
                          pb-7
                          pt-1
                          text-left

                          sm:pb-8

                          md:pb-9
                        "
                      >
                        <h3
                          className="
                            max-w-[calc(100%-50px)]
                            text-[17px]
                            font-[450]
                            leading-[1.35]
                            tracking-[-0.035em]
                            text-[#101827]

                            sm:text-[19px]

                            lg:text-[20px]
                          "
                        >
                          {faq.question}
                        </h3>

                        {/* =================================================
                            ARROW
                        ================================================= */}

                        <span
                          className="
                            flex
                            h-8
                            w-8
                            shrink-0
                            items-center
                            justify-center
                          "
                        >
                          <ArrowDown
                            size={20}
                            strokeWidth={1.5}
                            className={`
                              text-[#202020]
                              transition-transform
                              duration-500
                              ease-in-out

                              ${
                                isActive
                                  ? "rotate-180"
                                  : "rotate-0"
                              }
                            `}
                          />
                        </span>
                      </button>

                      {/* =================================================
                          ANSWER
                      ================================================= */}

                      <div
                        className={`
                          grid
                          overflow-hidden
                          transition-[grid-template-rows]
                          duration-700
                          ease-[cubic-bezier(0.16,1,0.3,1)]

                          ${
                            isActive
                              ? "grid-rows-[1fr]"
                              : "grid-rows-[0fr]"
                          }
                        `}
                      >
                        <div className="min-h-0">
                          <div
                            className="
                              mb-8
                              w-full
                              max-w-[calc(100%-50px)]
                            "
                          >
                            <p
                              className="
                                text-[16px]
                                font-[450]
                                leading-[1.6]
                                tracking-[-0.02em]
                                text-[#101827]

                                sm:text-[18px]
                              "
                            >
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}