"use client";

import {
  useLayoutEffect,
  useRef,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ShieldCheck,
  Database,
  LockKeyhole,
  Activity,
  SlidersHorizontal,
  Scale,
  Gauge,
  Eye,
  CircleCheck,
  Settings2,
  type LucideIcon,
} from "lucide-react";

import type { ServiceData } from "@/data/services/services";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  service: ServiceData;
};

/* ==========================================================
   ICON MAPPING
========================================================== */

function getControlIcon(
  title: string,
  index: number
): LucideIcon {
  const name = title.toLowerCase();

  if (
    name.includes("security") ||
    name.includes("privacy")
  ) {
    return LockKeyhole;
  }

  if (
    name.includes("data") ||
    name.includes("governance")
  ) {
    return Database;
  }

  if (
    name.includes("quality") ||
    name.includes("safety")
  ) {
    return ShieldCheck;
  }

  if (
    name.includes("performance") ||
    name.includes("monitor")
  ) {
    return Activity;
  }

  if (
    name.includes("evaluation") ||
    name.includes("testing")
  ) {
    return SlidersHorizontal;
  }

  if (
    name.includes("responsible") ||
    name.includes("ethics") ||
    name.includes("fairness")
  ) {
    return Scale;
  }

  if (
    name.includes("scalability") ||
    name.includes("scale")
  ) {
    return Gauge;
  }

  if (
    name.includes("observability") ||
    name.includes("visibility")
  ) {
    return Eye;
  }

  if (
    name.includes("product")
  ) {
    return CircleCheck;
  }

  if (
    name.includes("cost")
  ) {
    return Gauge;
  }

  if (
    name.includes("control")
  ) {
    return Settings2;
  }

  const fallbackIcons: LucideIcon[] = [
    ShieldCheck,
    Database,
    LockKeyhole,
    Activity,
    SlidersHorizontal,
    Scale,
  ];

  return fallbackIcons[index % fallbackIcons.length];
}

/* ==========================================================
   COMPONENT
========================================================== */

export default function ServiceControls({
  service,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const intro = ref.current?.querySelector(
        ".controls-intro"
      );

      const items = gsap.utils.toArray<HTMLElement>(
        ".control-item"
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 72%",
          once: true,
        },
      });

      if (intro) {
        tl.from(intro, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      }

      if (items.length) {
        tl.from(
          items,
          {
            y: 35,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.35"
        );
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="
        relative
        overflow-hidden
        bg-white
        text-[#101827]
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

          md:px-10
          md:py-32

          lg:px-12
          lg:py-36

          xl:px-16
        "
      >

        {/* ==================================================
            INTRO
        ================================================== */}

        <div
          className="
            controls-intro
            mx-auto
             mb-10
            text-center

            sm:mb-14

            md:mb-16

            lg:mb-20

            xl:mb-24
           
          "
        >

   

          {/* TITLE */}

 <h2
              className="
                mx-auto
              font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]

              sm:text-[clamp(2.5rem,6vw,3.5rem)]
              "
            >            AI you can rely on
          </h2>

          {/* DESCRIPTION */}

          <p
           className=" mx-auto
              mt-6
              max-w-[610px]
              text-[#101827]

              text-[16px]
              leading-7

              sm:mt-7
              sm:text-[16px]
              sm:leading-[1.8]

              md:mt-8
              md:text-[17px]

              lg:mt-9
              lg:text-[18px]

              xl:mt-10
              xl:text-[18px]">
            Mentoroid builds intelligent systems with the safeguards, reliability, and scalability needed to perform consistently in real-world environments.
          </p>

        </div>

        {/* ==================================================
            CONTROLS GRID
        ================================================== */}

        <div
          className="
            mx-auto
            mt-20
            max-w-[1200px]

            grid
            grid-cols-1

            gap-x-12
            gap-y-14

            sm:grid-cols-2
            sm:gap-x-10
            sm:gap-y-16

            lg:grid-cols-3
            lg:gap-x-16
            lg:gap-y-20

            xl:gap-x-20
          "
        >

          {service.controls.map((control, index) => {
            const Icon = getControlIcon(
              control.title,
              index
            );

            return (
              <article
                key={control.title}
                className="
                  control-item
                  group
                  relative
                "
              >

                {/* ICON */}

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center

                    rounded-[9px]

                    border
                    border-black/10

                    bg-[#E8E8E8]

                    transition-all
                    duration-300

                    group-hover:border-black/20
                    group-hover:bg-[#e9ebee]
                  "
                >
                  <Icon
                    size={30}
                    strokeWidth={1.7}
                    className="
                      text-[#29443B]
                      font-bold
                      transition-transform
                      duration-300

                      group-hover:scale-110
                    "
                  />
                </div>

                {/* TITLE */}

                <h3
                  className="
                    mt-6

                    text-2xl
                    font-[450]
                    leading-[1.1]

                    tracking-[-0.03em]

                    text-[#101827]
                   
                    sm:text-[21px]
                  "
                >
                  {control.title}
                </h3>

                {/* DESCRIPTION */}

                <p
                  className="
                    mt-3
                    max-w-[350px]

                    text-[14px]
                    leading-[1.65]

                    text-[#101827]

                    sm:text-sm
                    sm:leading-6
                  "
                >
                  {control.description}
                </p>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}