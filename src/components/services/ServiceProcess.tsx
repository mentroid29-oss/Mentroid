"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { ServiceData } from "@/data/services/services";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  service: ServiceData;
};

export default function ServiceProcess({ service }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.from(introRef.current, {
        y: 45,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      }).from(
        imageRef.current,
        {
          y: 55,
          opacity: 0,
          scale: 0.98,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        overflow-hidden
        bg-white
        py-16
        text-[#101827]

        sm:py-20

        md:py-24

        lg:py-28

        xl:py-32

        2xl:py-36
      "
      
    >
       <div className="absolute inset-0 z-0 overflow-hidden">
  {/* <video
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    aria-hidden="true"
    className="
      absolute
      inset-0
      h-full
      w-full
      object-cover
      object-center
    "
  >
    <source
      src="/assets/services/process-bg.webm"
      type="video/webm"
    />
  </video> */}

  {/* Readability overlay */}
  <div className="absolute inset-0 bg-white/22" />
</div>
      <div
        className="
          mx-auto
          w-full
          max-w-[1600px]

          px-5

          sm:px-7

          md:px-8

          lg:px-10

          xl:px-12

          2xl:px-16
        "
      >
        {/* =========================
            INTRO
        ========================= */}
        <div
          ref={introRef}
          className="
            mb-10
            text-center

            sm:mb-14

            md:mb-16

            lg:mb-20

            xl:mb-24
          "
        >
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

                lg:text-6xl
                lg:leading-[1.25]

              sm:text-[clamp(2.5rem,6vw,3.5rem)]

            

              

            "
          >
            Ideas are easy. Making them work is what matters.
          </h2>

          <p
            className="
              mx-auto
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
              xl:text-[18px]
            "
          >
            We turn your business goals into thoughtfully designed, reliable
            AI solutions that are built to perform in the real world.
          </p>
        </div>

        {/* =========================
            WORKFLOW IMAGE
        ========================= */}
        <div
          ref={imageRef}
          className="
            mx-auto
            w-full
            max-w-[1350px]

            mt-10

            sm:mt-14

            md:mt-16

            lg:mt-20

            xl:mt-24
          "
        >
          <div
            className="
              w-full
              overflow-hidden
              rounded-[18px]

              sm:rounded-[22px]

              md:rounded-[26px]

              lg:rounded-[30px]

              xl:rounded-[32px]
            "
          >
            <img
              src="/assets/services/process.webp"
              alt="Mentoroid AI development process workflow"
              className="
                block
                h-auto
                w-full
                max-w-full
                object-contain
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}