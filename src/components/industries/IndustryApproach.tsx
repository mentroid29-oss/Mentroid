"use client";

import {
  useLayoutEffect,
  useRef,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import type { IndustryPageData } from "@/data/industries/industries";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  data: IndustryPageData;
};

type IndustryStep =
  IndustryPageData["system"]["steps"][number];

type ApproachCardProps = {
  step: IndustryStep;
  index: number;
  data: IndustryPageData;
  registerRef?: (
    index: number,
    element: HTMLDivElement | null
  ) => void;
  onActivate?: (index: number) => void;
};

function ApproachCard({
  step,
  index,
  data,
  registerRef,
  onActivate,
}: ApproachCardProps) {
  return (
    <div
      ref={
        registerRef
          ? (element) => {
              registerRef(index, element);
            }
          : undefined
      }
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onActivate?.(index);
        }
      }}
      onClick={() => onActivate?.(index)}
      onFocus={() => onActivate?.(index)}
      role={onActivate ? "button" : undefined}
      tabIndex={onActivate ? 0 : undefined}
      onKeyDown={(event) => {
        if (
          onActivate &&
          (event.key === "Enter" ||
            event.key === " ")
        ) {
          event.preventDefault();
          onActivate(index);
        }
      }}
      className="
        group
        relative
        min-h-[220px]
        w-full
        cursor-pointer
        overflow-hidden
        rounded-[18px]
        border
       
        p-6
        transition-shadow
        duration-500
        hover:shadow-[0_20px_60px_rgba(15,23,42,0.07)]
        sm:min-h-[225px]
        sm:p-7
        lg:min-h-[235px]
        lg:p-6
      "
      style={{
        borderColor:
          "rgba(15, 23, 42, 0.10)",
      }}
    >
      {/* CARD HEADER */}

      <div className="flex items-start justify-between">
        <span
          data-step-number
          className="
            text-[28px]
            font-medium
            tracking-[-0.01em]
            lg:text-[18px]
          "
          style={{
            color: data.theme.accent,
            opacity:
              index === 0 ? 1 : 0.45,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        
      </div>

      {/* TITLE */}

      <h3
        className="
          mt-8
          max-w-[360px]
          text-[25px]
          font-[450]
          leading-[1.05]
          tracking-[-0.045em]
          sm:text-[22px]
          lg:mt-9
          lg:text-[28px]
        "
        style={{
          color: "#111318",
        }}
      >
        {step.title}
      </h3>

      {/* DESCRIPTION */}

      <p
        className="
          mt-3
          max-w-[330px]
          text-[16px]
          font-[450]
          text-[#555753] 
          leading-[1.55]
          sm:text-[13px]
          lg:text-[15px]
        "
       
      >
        {step.description}
      </p>

      {/* ACTIVE LINE */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-[2px]
          w-full
          overflow-hidden
        "
      >
        <span
          data-step-line
          className="
            block
            h-full
            w-full
            origin-left
            scale-x-0
            Mentoroid-gradient-border
          "
          
        />
      </div>
    </div>
  );
}

export default function IndustryApproach({
  data,
}: Props) {
  const sectionRef =
    useRef<HTMLElement | null>(null);

  /*
   * IMPORTANT:
   * These refs belong ONLY to desktop cards.
   */
  const desktopCardRefs =
    useRef<(HTMLDivElement | null)[]>([]);

  const imageRefs =
    useRef<(HTMLDivElement | null)[]>([]);

  const mobileImageRefs =
    useRef<(HTMLDivElement | null)[]>([]);

  /*
   * Allows card click to trigger the
   * same animation used by ScrollTrigger.
   */
  const activateStepRef =
    useRef<(index: number) => void>(
      () => {}
    );

  const steps =
    data.system.steps.slice(0, 4);

  const registerDesktopCardRef = (
    index: number,
    element: HTMLDivElement | null
  ) => {
    desktopCardRefs.current[index] =
      element;
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || steps.length === 0) {
      return;
    }

    const ctx = gsap.context(() => {
      const desktopCards = desktopCardRefs.current;
      const desktopImages = imageRefs.current;
      const mobileImages = mobileImageRefs.current;

      /*
       * ONE interaction function for every device.
       *
       * - No card is selected automatically by scrolling.
       * - Every card remains fully visible.
       * - Desktop/laptop: hover changes the image.
       * - Every device: click/tap changes the image.
       * - The last selected image remains selected.
       */
      const activateStep = (index: number) => {
        if (index < 0 || index >= steps.length) {
          return;
        }

        const allImages = [
          ...desktopImages,
          ...mobileImages,
        ];

        /*
         * Preserve the existing card design.
         * Only the existing number + bottom line respond.
         * There is NO opacity dimming or movement of inactive cards.
         */
        desktopCards.forEach((card, cardIndex) => {
          if (!card) return;

          const number =
            card.querySelector<HTMLElement>(
              "[data-step-number]"
            );

          const line =
            card.querySelector<HTMLElement>(
              "[data-step-line]"
            );

          if (cardIndex === index) {
            if (number) {
              gsap.to(number, {
                opacity: 1,
                duration: 0.2,
                overwrite: true,
              });
            }

            if (line) {
              gsap.to(line, {
                scaleX: 1,
                duration: 0.35,
                ease: "power3.out",
                overwrite: true,
              });
            }
          } else {
            if (number) {
              gsap.to(number, {
                opacity: 0.45,
                duration: 0.2,
                overwrite: true,
              });
            }

            if (line) {
              gsap.to(line, {
                scaleX: 0,
                duration: 0.25,
                overwrite: true,
              });
            }
          }
        });

        /*
         * Cross-fade desktop and mobile/tablet image stacks.
         */
        allImages.forEach((image, imageIndex) => {
          if (!image) return;

          const isDesktopImage =
            imageIndex < desktopImages.length;

          const actualIndex = isDesktopImage
            ? imageIndex
            : imageIndex - desktopImages.length;

          gsap.to(image, {
            opacity: actualIndex === index ? 1 : 0,
            scale: actualIndex === index ? 1 : 1.035,
            duration:
              actualIndex === index ? 0.65 : 0.4,
            ease: "power3.out",
            overwrite: true,
          });
        });

        /*
         * Preserve the existing subtle image zoom.
         */
        const currentImages = [
          desktopImages[index],
          mobileImages[index],
        ];

        currentImages.forEach((image) => {
          if (!image) return;

          const inner =
            image.querySelector<HTMLElement>(
              "[data-image-inner]"
            );

          if (!inner) return;

          gsap.fromTo(
            inner,
            { scale: 1.055 },
            {
              scale: 1,
              duration: 1,
              ease: "power3.out",
              overwrite: true,
            }
          );
        });
      };

      /*
       * Make the same interaction available to desktop,
       * tablet and mobile cards.
       */
      activateStepRef.current = activateStep;

      const mm = gsap.matchMedia();

      /*
       * ============================================================
       * REDUCED MOTION
       * ============================================================
       */

      mm.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          gsap.set(desktopCards, {
            opacity: 1,
            y: 0,
          });

          gsap.set(
            [
              ...desktopImages,
              ...mobileImages,
            ],
            {
              opacity: 0,
              scale: 1,
            }
          );

          if (desktopImages[0]) {
            gsap.set(desktopImages[0], {
              opacity: 1,
            });
          }

          if (mobileImages[0]) {
            gsap.set(mobileImages[0], {
              opacity: 1,
            });
          }

          desktopCards.forEach((card) => {
            if (!card) return;

            const line =
              card.querySelector<HTMLElement>(
                "[data-step-line]"
              );

            if (line) {
              gsap.set(line, {
                scaleX: 0,
              });
            }
          });
        }
      );

      /*
       * ============================================================
       * DESKTOP / LAPTOP
       * ============================================================
       */

      mm.add(
        "(min-width: 1024px)",
        () => {
          /*
           * Existing card entrance animation only.
           * Scrolling never changes the selected card.
           */
          gsap.set(desktopCards, {
            opacity: 0,
            y: 35,
          });

          gsap.to(desktopCards, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              once: true,
            },
          });

          /*
           * First image is only the initial visual.
           * It is not an "active card".
           */
          gsap.set(desktopImages, {
            opacity: 0,
            scale: 1.045,
          });

          if (desktopImages[0]) {
            gsap.to(desktopImages[0], {
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 72%",
                once: true,
              },
            });
          }
        }
      );

      /*
       * ============================================================
       * MOBILE / TABLET
       * ============================================================
       */

      mm.add(
        "(max-width: 1023px)",
        () => {
          /*
           * Keep the existing mobile/tablet card entrance.
           * No card becomes active because of scrolling.
           */
          const mobileCards =
            section.querySelectorAll<HTMLElement>(
              "[data-mobile-approach-card]"
            );

          mobileCards.forEach((card) => {
            gsap.fromTo(
              card,
              {
                opacity: 0,
                y: 30,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          });

          /*
           * First image is the initial visual.
           * Tapping a card swaps the image.
           */
          gsap.set(mobileImages, {
            opacity: 0,
            scale: 1.045,
          });

          if (mobileImages[0]) {
            gsap.to(mobileImages[0], {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 86%",
                once: true,
              },
            });
          }
        }
      );

          const refreshId =
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

      return () => {
        window.cancelAnimationFrame(refreshId);
        activateStepRef.current = () => {};
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, [data.system.steps, steps.length]);

  return (
  <section
  ref={sectionRef}
  data-navbar-theme="light"
  className="
    relative
  w-full
  overflow-hidden
  bg-[#faf9f7]
 
    sm:py-32
   
    lg:py-30
    
  "
  style={{
    color: "#101827",
  }}
>
 

      <div
        className="
        z-10
        relative
          mx-auto
          w-full
          max-w-[1600px]
          px-5
          py-24
          sm:px-8
          sm:py-28
          md:px-10
          md:py-32
          lg:px-[5vw]
          lg:py-[5vw]
        "
      >
        {/* ==========================================================
            INTRO
        ========================================================== */}

        <div
          className="
            grid
            items-start
            gap-10
            lg:grid-cols-[1.1fr_0.9fr]
            lg:gap-16
          "
        >
          <div>
            <h2
              className="
                max-w-[1050px]
               font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-5xl
                lg:leading-[1.25]
              "
            >
              {data.system.title}
            </h2>
          </div>

          <div
            className="
              flex
              lg:justify-center
            "
          >
            <p
              className="
                max-w-[430px]
               text-[#101827] 
                text-[16px]
                font-[450]
             leading-7
                tracking-[-0.005em]
                sm:text-[14px]
                lg:mt-12
                lg:text-[16px]
              "
              
            >
              {data.system.intro}
            </p>
          </div>
        </div>

        {/* ==========================================================
            APPROACH
        ========================================================== */}

        <div
          className="
            mt-16
            sm:mt-20
            md:mt-24
            lg:mt-20
          "
        >
          {/* ========================================================
              DESKTOP
          ======================================================== */}

          <div
            className="
              hidden
              lg:grid
              lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.05fr)_minmax(0,0.9fr)]
              lg:items-center
              lg:gap-x-6
              lg:gap-y-5
            "
          >
            {/* LEFT */}

            <div
              className="
                flex
                min-w-0
                flex-col
                gap-5
              "
            >
              {steps[0] && (
                <ApproachCard
                  step={steps[0]}
                  index={0}
                  data={data}
                  registerRef={
                    registerDesktopCardRef
                  }
                  onActivate={(index) =>
                    activateStepRef.current(
                      index
                    )
                  }
                />
              )}

              {steps[1] && (
                <ApproachCard
                  step={steps[1]}
                  index={1}
                  data={data}
                  registerRef={
                    registerDesktopCardRef
                  }
                  onActivate={(index) =>
                    activateStepRef.current(
                      index
                    )
                  }
                />
              )}
            </div>

            {/* CENTER IMAGE */}

            <div
              className="
                relative
                h-[610px]
                min-w-0
                overflow-hidden
                rounded-[20px]
                bg-white
              "
              style={{
                backgroundColor:
                  data.theme.sectionBgAlt,
              }}
            >
              {steps.map(
                (step, index) => (
                  <div
                    key={`center-image-${index}`}
                    ref={(element) => {
                      imageRefs.current[
                        index
                      ] = element;
                    }}
                    className="
                      absolute
                      inset-0
                      opacity-0
                      will-change-transform
                    "
                  >
                    {step.image ? (
                      <div
                        data-image-inner
                        className="
                          absolute
                          inset-0
                          will-change-transform
                        "
                      >
                        <img
                          src={step.image}
                          alt={`${data.name} — ${step.title}`}
                          className="
                            h-full
                            w-full
                            object-cover
                          "
                          loading={
                            index === 0
                              ? "eager"
                              : "lazy"
                          }
                          decoding="async"
                        />
                      </div>
                    ) : (
                      <div
                        data-image-inner
                        className="
                          absolute
                          inset-0
                        "
                        style={{
                          backgroundColor:
                            data.theme
                              .accentSoft,
                        }}
                      />
                    )}

                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-0
                      "
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.03) 48%, rgba(0,0,0,0.20) 100%)",
                      }}
                    />
                  </div>
                )
              )}
            </div>

            {/* RIGHT */}

            <div
              className="
                flex
                min-w-0
                flex-col
                gap-5
              "
            >
              {steps[2] && (
                <ApproachCard
                  step={steps[2]}
                  index={2}
                  data={data}
                  registerRef={
                    registerDesktopCardRef
                  }
                  onActivate={(index) =>
                    activateStepRef.current(
                      index
                    )
                  }
                />
              )}

              {steps[3] && (
                <ApproachCard
                  step={steps[3]}
                  index={3}
                  data={data}
                  registerRef={
                    registerDesktopCardRef
                  }
                  onActivate={(index) =>
                    activateStepRef.current(
                      index
                    )
                  }
                />
              )}
            </div>
          </div>

          {/* ========================================================
              MOBILE / TABLET
          ======================================================== */}

          <div className="lg:hidden">
            {/* MOBILE IMAGE */}

            <div
              className="
                relative
                mb-8
                h-[clamp(380px,58svh,610px)]
                min-h-[380px]
                sm:min-h-[430px]
                overflow-hidden
                rounded-[20px]
              "
              style={{
                backgroundColor:
                  data.theme.sectionBgAlt,
              }}
            >
              {steps.map((step, index) => (
                <div
                  key={`mobile-image-${index}`}
                  ref={(element) => {
                    mobileImageRefs.current[index] =
                      element;
                  }}
                  className="
                    absolute
                    inset-0
                    opacity-0
                    will-change-transform
                  "
                >
                  {step.image ? (
                    <div
                      data-image-inner
                      className="
                        absolute
                        inset-0
                        will-change-transform
                      "
                    >
                      <img
                        src={step.image}
                        alt={`${data.name} — ${step.title}`}
                        className="
                          h-full
                          w-full
                          object-cover
                        "
                        loading={
                          index === 0
                            ? "eager"
                            : "lazy"
                        }
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <div
                      data-image-inner
                      className="
                        absolute
                        inset-0
                      "
                      style={{
                        backgroundColor:
                          data.theme.accentSoft,
                      }}
                    />
                  )}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                    "
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.22) 100%)",
                    }}
                  />
                </div>
              ))}

              
            </div>

            {/* MOBILE CARDS */}

            <div
              className="
                grid
                gap-4
                sm:grid-cols-2
              "
            >
              {steps.map(
                (step, index) => (
                  <div
                    key={`${step.title}-${index}`}
                    data-mobile-approach-card
                  >
                    <ApproachCard
                      step={step}
                      index={index}
                      data={data}
                      onActivate={(index) =>
                        activateStepRef.current(
                          index
                        )
                      }
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}