
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ServiceData } from "@/data/services/services";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  service: ServiceData;
};

export default function ServiceCapabilities({ service }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".capabilities-intro",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".capability-title",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".capabilities-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="
        relative
        overflow-hidden
        bg-white
        pb-20
        text-[#101827]
      "
    >
      {/* CONTENT CONTAINER */}
      <div
        className="
          mx-auto
          max-w-[1660px]
          px-5
          pt-24
          sm:px-8
          
          md:px-10
          md:py-10
          lg:px-12
          lg:pt-35
          xl:px-16
          2xl:px-20
        "
      >
        {/* INTRO */}
        <div
          className="
            capabilities-intro
            relative
            z-[2]
            mx-auto
            w-full
            max-w-[1320px]
            text-center
          "
        >
          <p
            className="
              mx-auto
              mt-7
              mb-[19px]
              text-[12px]
              font-medium
              uppercase
              leading-[1.4]
              tracking-[0.035em]
              md:mb-5
              md:text-[12px]
            "
          >
            Capabilities
          </p>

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
            Capabilities needed to
            turn complex ideas into technology.
          </h2>
        </div>

        {/* CAPABILITY TITLES */}
        <div
          className="
            capabilities-grid
            mx-auto
            mt-10
            flex
            max-w-[1650px]
            flex-wrap
            justify-center
            gap-y-2
            sm:mt-20
            sm:gap-y-14
            lg:mt-24
            lg:gap-y-10
          "
        >
          {service.capabilities.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="
                capability-title
                group
                w-full
                px-3
                text-center
                sm:w-1/2
                lg:w-1/4
                lg:px-5
              "
            >
              <div
                className="
                  relative
                  flex
                  min-h-[75px]
                  items-center
                  justify-center
                 
                  pb-5
                  sm:min-h-[90px]
                  sm:pb-7
                  lg:min-h-[105px]
                "
              >
                <h3
                  className="
                    font-sans
                            text-2xl
                            font-normal
                            leading-snug
                            tracking-[-0.065em]
                          text-[#17191c]
                            md:text-[2.8rem]
                            lg:text-5xl
                            lg:leading-[1.25]
                            transition-colors
                            duration-300
                   
                    group-hover:text-[#29443B]
                    sm:text-2xl
                    lg:text-[26px]
                    xl:text-4xl
                  "
                >
                  {item.title}
                </h3>

<span
  className="
    absolute
    bottom-[-1px]
    left-1/2
    h-[2px]
    w-0
    -translate-x-1/2
    transition-all
    duration-500
    ease-out
    group-hover:w-1/2
  "
  style={{
    background:
      "linear-gradient(90deg, #FF765F 0%, #D66F9C 50%, #536FCE 100%)",
  }}
/>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
