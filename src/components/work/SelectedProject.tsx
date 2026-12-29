"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  // {
  //   number: "01",
  //   category: "Education",
  //   title: "LearnSphere",
  //   description:
  //     "An educational platform with science and maths content, interactive simulations and an AI tutor. Explore the relationship between learning content and a conversational interface.",
  //   image:
  //     "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1800&q=90",
  //   href: "/work/learnsphere/",
  //   label: "Portfolio project",
  // },

  {
    number: "02",
    category: "Agriculture",
    title: "AgriTech",
    description:
      "An agriculture platform bringing together crop-related models and plant disease detection. Explore how model outputs can be presented within an application.",
    image:
      "/assets/work/project/agri-tech.webp",
    href: "/work/agritech/",
    label: "Portfolio project",
  },

  // {
  //   number: "03",
  //   category: "Signal analysis",
  //   title: "ECGenius",
  //   description:
  //     "A deep learning application described in the Mentoroid portfolio for ECG signal analysis and arrhythmia classification using PyTorch and Flask.",
  //   image:
  //     "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1800&q=90",
  //   href: "/work/ecgenius/",
  //   label: "Portfolio project",
  //   note:
  //     "This project overview does not establish suitability for clinical use.",
  // },

  {
    number: "04",
    category: "Visual assistance",
    title: "VisionSTRA",
    description:
      "A visual assistance project described as using object detection and browser camera processing, with an interface designed around navigation support.",
    image:
      "/assets/work/project/vision-stra.webp",
    href: "/work/visionstra/",
    label: "Portfolio project",
  
  },
];

export default function SelectedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLAnchorElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);
  const [cardWidth, setCardWidth] = useState(0);
  const [gap, setGap] = useState(24);

  /*
   * IMPORTANT:
   * This is state because it is used by JSX.
   *
   * The ref is still used for pointer tracking because
   * pointer movement itself should not cause unnecessary
   * React renders.
   */
  const [isDragging, setIsDragging] = useState(false);

  const isDraggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragCurrentX = useRef(0);
  const hasDraggedRef = useRef(false);

  /*
   * =========================================================
   * RESPONSIVE CARD COUNT + CARD WIDTH
   * =========================================================
   */

  const updateMeasurements = useCallback(() => {
    if (!viewportRef.current || !firstCardRef.current) {
      return;
    }

    const width = window.innerWidth;

    const cardsVisible = width >= 1024 ? 2 : 1;

    setVisibleCards(cardsVisible);

    const viewportWidth =
      viewportRef.current.getBoundingClientRect().width;

    const currentGap = cardsVisible === 2 ? 24 : 24;

    setGap(currentGap);

    const calculatedCardWidth =
      cardsVisible === 2
        ? (viewportWidth - currentGap) / 2
        : viewportWidth;

    setCardWidth(calculatedCardWidth);
  }, []);

  useEffect(() => {
    updateMeasurements();

    window.addEventListener(
      "resize",
      updateMeasurements
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateMeasurements
      );
    };
  }, [updateMeasurements]);

  /*
   * =========================================================
   * KEEP INDEX VALID WHEN RESPONSIVE LAYOUT CHANGES
   * =========================================================
   */

  const maxIndex = Math.max(
    0,
    projects.length - visibleCards
  );

  useEffect(() => {
    setActiveIndex((previous) =>
      Math.min(previous, maxIndex)
    );
  }, [maxIndex]);

  /*
   * =========================================================
   * ENTRANCE ANIMATION
   * =========================================================
   */

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.utils.toArray<HTMLElement>(
        ".selected-project-intro"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".selected-project-card"
      );

      gsap.fromTo(
        intro,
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
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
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
            start: "top 65%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /*
   * =========================================================
   * NAVIGATION
   * =========================================================
   *
   * IMPORTANT FIX:
   *
   * Previously:
   *
   * last -> first
   * first -> last
   *
   * We DO NOT want looping.
   *
   * Now:
   *
   * first -> stays first
   * last -> stays last
   */

  const goNext = useCallback(() => {
    setActiveIndex((previous) => {
      if (previous >= maxIndex) {
        return previous;
      }

      return previous + 1;
    });
  }, [maxIndex]);

  const goPrevious = useCallback(() => {
    setActiveIndex((previous) => {
      if (previous <= 0) {
        return previous;
      }

      return previous - 1;
    });
  }, []);

  /*
   * =========================================================
   * KEYBOARD
   * =========================================================
   */

  useEffect(() => {
    const handleKeyboard = (
      event: KeyboardEvent
    ) => {
      if (event.key === "ArrowRight") {
        goNext();
      }

      if (event.key === "ArrowLeft") {
        goPrevious();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, [goNext, goPrevious]);

  /*
   * =========================================================
   * POINTER / SWIPE
   * =========================================================
   */

const handlePointerDown = (
  event: React.PointerEvent<HTMLDivElement>
) => {
  // Ignore non-primary mouse buttons
  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  isDraggingRef.current = true;
  hasDraggedRef.current = false;

  dragStartX.current = event.clientX;
  dragCurrentX.current = event.clientX;

  setIsDragging(true);

  // Do not call setPointerCapture here.
  // It can interfere with normal anchor click behaviour.
};
  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDraggingRef.current) {
      return;
    }

    dragCurrentX.current = event.clientX;

    const distance =
      dragCurrentX.current -
      dragStartX.current;

    if (Math.abs(distance) > 8) {
      hasDraggedRef.current = true;
    }
  };

  /*
   * =========================================================
   * FINISH SWIPE
   * =========================================================
   *
   * Boundary behavior:
   *
   * At first:
   * swipe right -> NOTHING
   *
   * At last:
   * swipe left -> NOTHING
   */

  const finishSwipe = () => {
    if (!isDraggingRef.current) {
      return;
    }

    const distance =
      dragCurrentX.current -
      dragStartX.current;

    const swipeThreshold = 60;

    if (
      Math.abs(distance) >=
      swipeThreshold
    ) {
      /*
       * Swipe LEFT
       */
      if (
        distance < 0 &&
        activeIndex < maxIndex
      ) {
        goNext();
      }

      /*
       * Swipe RIGHT
       */
      else if (
        distance > 0 &&
        activeIndex > 0
      ) {
        goPrevious();
      }
    }

    isDraggingRef.current = false;

    setIsDragging(false);

    dragStartX.current = 0;
    dragCurrentX.current = 0;
  };

const handlePointerUp = () => {
  finishSwipe();
};

  const handlePointerCancel = () => {
    isDraggingRef.current = false;

    setIsDragging(false);

    dragStartX.current = 0;
    dragCurrentX.current = 0;
  };

  /*
   * =========================================================
   * PREVENT LINK CLICK AFTER SWIPE
   * =========================================================
   */

  const handleCardClick = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (hasDraggedRef.current) {
      event.preventDefault();

      hasDraggedRef.current = false;
    }
  };

  /*
   * =========================================================
   * EXACT PIXEL TRANSLATION
   * =========================================================
   *
   * This part is intentionally kept exactly as your
   * original architecture.
   *
   * Instead of percentage translation, we use the
   * actual rendered card width + gap.
   *
   * This works correctly at every breakpoint.
   */

  const translateX =
    activeIndex *
    (cardWidth + gap);

  return (
    <section
      ref={sectionRef}
      className="
        

        px-5
        py-16

        sm:px-8
        sm:py-20

        md:px-10
        md:py-24

        lg:px-12
        lg:py-28

        xl:px-16
        xl:py-32

        2xl:px-20
        2xl:py-36
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1472px]
        "
      >

        {/* =====================================================
            INTRO
        ===================================================== */}

        <div
          className="
            selected-project-intro
              max-w-[1200px] 
            mx-auto
            mb-12
            flex
            max-w-3xl
            flex-col
            items-center
            justify-center
            text-center

            sm:mb-14

            md:mb-16

            lg:mb-20
          "
        >
          <div
            className="
              mb-5
              text-[10px]
              font-medium
              uppercase
              tracking-[0.16em]
              text-[#101827]

              sm:text-[11px]
            "
          >
            Case Studies
          </div>

          <h2
            className="
          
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
            Work that turns ideas into impact.
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-[610px]
              text-[16px]
              leading-7
              text-[#101827]

              sm:mt-7
              sm:text-[17px]
              sm:leading-[1.8]

              md:text-[18px]
            "
          >
            Explore intelligent products, applications and
            digital experiences we've built to solve real
            business problems.
          </p>
        </div>

        {/* =====================================================
            CAROUSEL
        ===================================================== */}

        <div className="relative">

          {/* CONTROLS */}

          <div
            className="
              mb-6
              flex
              items-center
              justify-between
            "
          >
            {/* COUNTER */}

            <div
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.12em]
                text-[#77736d]
              "
            >
              {/* <span className="text-black">
                {String(activeIndex + 1).padStart(
                  2,
                  "0"
                )}
              </span>

              <span className="mx-2 text-black/20">
                /
              </span>

              <span>
                {String(projects.length).padStart(
                  2,
                  "0"
                )}
              </span> */}
            </div>

            {/* ARROWS */}

            {/* <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevious}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  border
                  border-black/85
                  bg-transparent
                  text-black
                  transition-all
                  duration-300
                  hover:-translate-x-0.5
                  hover:border-black/30
                  hover:bg-black
                  hover:text-white
                  active:scale-95

                  disabled:pointer-events-none
                  disabled:opacity-30

                  sm:h-12
                  sm:w-12
                "
              >
                <ArrowLeft
                  size={17}
                  strokeWidth={1.5}
                />
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === maxIndex}
                aria-label="Next project"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  
                  border
                  border-black/85
                  bg-transparent
                  text-black
                  transition-all
                  duration-300
                  hover:translate-x-0.5
                  hover:border-black/30
                  hover:bg-black
                  hover:text-white
                  active:scale-95

                  disabled:pointer-events-none
                  disabled:opacity-30

                  sm:h-12
                  sm:w-12
                "
              >
                <ArrowRight
                  size={17}
                  strokeWidth={1.5}
                />
              </button>
            </div> */}
          </div>

          {/* ===================================================
              VIEWPORT
          =================================================== */}

          <div
            ref={viewportRef}
            className="
              w-full
              overflow-hidden
              touch-pan-y
              select-none
              cursor-grab

              active:cursor-grabbing
            "
            onPointerDown={
              handlePointerDown
            }
            onPointerMove={
              handlePointerMove
            }
            onPointerUp={
              handlePointerUp
            }
            onPointerCancel={
              handlePointerCancel
            }
          >

            {/* =================================================
                TRACK
            ================================================= */}

            <div
              ref={trackRef}
              className="
                flex
                gap-6
                will-change-transform
              "
              style={{
                transform: `translate3d(-${translateX}px, 0, 0)`,

                /*
                 * FIX:
                 *
                 * Previously this was:
                 *
                 * isDraggingRef.current
                 *
                 * which is not reactive in JSX.
                 *
                 * Now React state controls the transition.
                 */
                transition: isDragging
                  ? "none"
                  : "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {projects.map(
                (project, index) => (
                  <Link
                    key={project.title}
                    ref={
                      index === 0
                        ? firstCardRef
                        : undefined
                    }
                    href={project.href}
                    onClick={
                      handleCardClick
                    }
                    draggable={false}
                    className="
                      selected-project-card
                      group
                      block
                      shrink-0
                      opacity-0
                    "
                    style={{
                      width:
                        cardWidth ||
                        "100%",
                    }}
                  >

                    {/* =================================================
                        IMAGE
                    ================================================= */}

                    <div
                      className="
                        relative
                        aspect-[16/9]
                        w-full
                        overflow-hidden
                        rounded-lg
                        bg-black
                      "
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} project`}
                        fill
                        loading="lazy"
                        draggable={false}
                        sizes="
                          (max-width: 767px) 100vw,
                          (max-width: 1023px) 100vw,
                          50vw
                        "
                        className="
                          object-cover
                          transition-transform
                          duration-700
                          ease-[cubic-bezier(0.16,1,0.3,1)]
                          group-hover:scale-[1.035]
                        "
                      />
                    </div>

                    {/* =================================================
                        INFORMATION
                    ================================================= */}

                    <div
                      className="
                        relative
                        z-20
                        pt-6
                      "
                    >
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

                      <h3
                        className="
                          mt-1
                          font-sans
                          text-2xl
                          font-normal
                          leading-[1.33]
                          tracking-[-0.025em]
                          text-[#101827]

                          sm:text-[28px]

                          lg:text-[30px]
                        "
                      >
                        {project.title}
                      </h3>

                      <p
                        className="
                          mt-4
                          max-w-[560px]
                          text-[14px]
                          leading-6
                          text-[#101827]

                          sm:text-[15px]
                          sm:leading-7
                        "
                      >
                        {project.description}
                      </p>


                      <div
                        className="
                          mt-7
                          flex
                          items-center
                          gap-3
                          text-[11px]
                          font-medium
                          uppercase
                          tracking-[0.08em]
                          text-[#101827]
                        "
                      >
                        <span
                          className="
                            border-b
                            border-[#202020]
                            pb-1
                          "
                        >
                          Explore{" "}
                          {project.title}
                        </span>

                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.5}
                          className="
                            transition-transform
                            duration-500
                            group-hover:-translate-y-1
                            group-hover:translate-x-1
                          "
                        />
                      </div>
                    </div>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* ===================================================
              PROGRESS
          =================================================== */}

          <div
            className="
              mt-10
              flex
              items-center
              gap-2
            "
          >
            {projects.map(
              (project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={`Go to ${project.title}`}
                  onClick={() =>
                    setActiveIndex(
                      Math.min(
                        index,
                        maxIndex
                      )
                    )
                  }
                  className="
                    h-[2px]
                    flex-1
                    max-w-[80px]
                    overflow-hidden
                    bg-black/10
                  "
                >
                  <span
                    className={`
                      block
                      h-full
                      Mentoroid-gradient-border 
                      transition-all
                      duration-500

                      ${
                        index ===
                        activeIndex
                          ? "w-full"
                          : "w-0"
                      }
                    `}
                  />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}