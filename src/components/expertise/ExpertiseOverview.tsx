"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import type { ExpertisePage } from "@/data/expertise/expertise";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  expertise: ExpertisePage;
};

export default function ExpertiseOverview({
  expertise,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  /* ============================================================
     CHECK CAROUSEL POSITION
  ============================================================ */

  const updateScrollButtons = () => {
    const container = carouselRef.current;

    if (!container) return;

    const maxScroll =
      container.scrollWidth - container.clientWidth;

    setCanScrollLeft(container.scrollLeft > 5);

    setCanScrollRight(
      container.scrollLeft < maxScroll - 5
    );
  };

  /* ============================================================
     SCROLL LEFT / RIGHT
  ============================================================ */

  const scrollCarousel = (
    direction: "left" | "right"
  ) => {
    const container = carouselRef.current;

    if (!container) return;

    const firstCard = container.querySelector(
      ".expertise-overview-card"
    ) as HTMLElement | null;

    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;

    const computedStyle =
      window.getComputedStyle(container);

    const gap = parseFloat(
      computedStyle.gap || "0"
    );

    const scrollAmount = cardWidth + gap;

    container.scrollBy({
      left:
        direction === "right"
          ? scrollAmount
          : -scrollAmount,
      behavior: "smooth",
    });
  };

  /* ============================================================
     SCROLL LISTENER
  ============================================================ */

  useEffect(() => {
    const container = carouselRef.current;

    if (!container) return;

    updateScrollButtons();

    const handleScroll = () => {
      updateScrollButtons();
    };

    const handleResize = () => {
      updateScrollButtons();
    };

    container.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      container.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [expertise]);

  /* ============================================================
     GSAP ANIMATION
  ============================================================ */

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.utils.toArray<HTMLElement>(
        ".expertise-overview-intro"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".expertise-overview-card"
      );

      gsap.fromTo(
        intro,
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 82%",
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
        border-b
        border-[#dfe3e8]
        bg-white
      "
    >
      <div
        className="
          mx-auto
          max-w-[1600px]
          px-5
          py-24

          sm:px-8
          sm:py-28

          lg:px-12
          lg:py-36
        "
      >

        {/* ============================================================
            INTRO
        ============================================================ */}

        <div
          className="
            grid
            gap-10

            lg:grid-cols-[1.05fr_0.95fr]
            lg:items-end
            lg:gap-20
          "
        >

          {/* LEFT */}

          <div className="expertise-overview-intro">

            <h2
              className="
                max-w-[850px]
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
              {expertise.whatWeBuild.title}
            </h2>

          </div>

          {/* RIGHT */}

          <div
            className="
              expertise-overview-intro
              flex
              flex-col
              lg:items-end
            "
          >

            <p
              className="
                max-w-[520px]
                text-base
                leading-7
                text-[#101827]
                sm:text-lg
                sm:leading-8
                lg:ml-auto
              "
            >
              {expertise.whatWeBuild.description}
            </p>

            {/* ========================================================
                SWIPE BUTTONS
            ======================================================== */}

            <div
              className="
                mt-7
                flex
                items-center
                gap-2
              "
            >

              {/* LEFT */}

              <button
                type="button"
                aria-label="Previous"
                onClick={() =>
                  scrollCarousel("left")
                }
                disabled={!canScrollLeft}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center

                  border
                  border-[#000000]
                  bg-transparent
                  text-[#101827]

                  transition-all
                  duration-300

                  hover:border-white
                  hover:bg-[#29443b]
                  hover:text-white

                  disabled:pointer-events-none
                  disabled:opacity-30

                  sm:h-12
                  sm:w-12
                "
              >
                <ArrowLeft
                  size={17}
                  strokeWidth={1.4}
                />
              </button>

              {/* RIGHT */}

              <button
                type="button"
                aria-label="Next"
                onClick={() =>
                  scrollCarousel("right")
                }
                disabled={!canScrollRight}
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center

                  border
                  border-[#101827]
                  bg-transparent
                  text-[#101827]

                  transition-all
                  duration-300

                  hover:border-white
                  hover:bg-[#29443b]
                  hover:text-white

                  disabled:pointer-events-none
                  disabled:opacity-30
                "
              >
                <ArrowRight
                  size={17}
                  strokeWidth={1.4}
                />
              </button>

            </div>

          </div>

        </div>

        {/* ============================================================
            CARDS
        ============================================================ */}

        <div
          ref={carouselRef}
          className="
            expertise-overview-grid

            mt-16

            flex
            gap-5
            overflow-x-auto

            scroll-smooth
            snap-x
            snap-mandatory

            pb-3

            sm:mt-20

            lg:mt-24
            lg:gap-[18px]

            [&::-webkit-scrollbar]:hidden
            [-ms-overflow-style:none]
            [scrollbar-width:none]
          "
        >

          {expertise.whatWeBuild.items.map(
            (item) => (

              <article
                key={item.number}
                className="
                  expertise-overview-card

                  group
                  relative
                  flex-none
                  snap-start
                  overflow-hidden
                  rounded-[7px]
                  bg-[#172027]

                  /* MOBILE */
                  w-[calc(100vw-56px)]
                  aspect-[0.84]

                  /* TABLET */
                  sm:w-[calc((100vw-108px)/2)]

                  /* DESKTOP */
                  lg:w-[calc((100%_-_46px)/4)]
                "
              >

                {/* ======================================================
                    IMAGE
                ====================================================== */}

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover

                    transition-transform
                    duration-[1200ms]
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    group-hover:scale-[1.055]
                  "
                />

                {/* ======================================================
                    IMAGE OVERLAY
                ====================================================== */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/65
                    via-black/5
                    to-transparent
                  "
                />

                {/* ==================================================
                    BOTTOM GLASS PANEL
                ================================================== */}

                <div
                  className="
                    absolute
                    bottom-2
                    left-2
                    right-2

                    rounded-[7px]

                    border
                    border-white/10

                    bg-black/35
                    backdrop-blur-[8px]

                    p-4

                    sm:bottom-2.5
                    sm:left-2.5
                    sm:right-2.5
                    sm:p-5

                    lg:bottom-2.5
                    lg:left-2.5
                    lg:right-2.5
                    lg:p-5
                  "
                >

                  {/* TOP ROW */}

                  <div
                    className="
                      mb-3
                      flex
                      items-center
                      justify-between
                    "
                  >

                    <span
                      className="
                        font-mono
                        text-[9px]
                        tracking-[0.08em]
                        text-white/55
                      "
                    >
                      {item.number}
                    </span>

                  </div>

                  {/* TITLE */}

                  <h3
                    className="
                      max-w-[90%]
                      font-sans
                      text-[1.45rem]
                      font-normal
                      leading-[1]
                      tracking-[-0.035em]
                      text-white

                      sm:text-[1.55rem]

                      lg:text-[1.45rem]
                    "
                  >
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p
                    className="
                      mt-2.5
                      max-w-[95%]
                      text-[11px]
                      leading-[1.5]
                      text-white/72

                      sm:text-[12px]

                      lg:text-[12px]
                    "
                  >
                    {item.description}
                  </p>

                </div>

              </article>

            )
          )}

        </div>

      </div>
    </section>
  );
}