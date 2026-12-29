"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { IndustryPageData } from "@/data/industries/industries";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  data: IndustryPageData;
};

export default function IndustryChallenge({ data }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const revealElements =
        gsap.utils.toArray<HTMLElement>(".challenge-reveal");

      gsap.fromTo(
        revealElements,
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      const cards =
        gsap.utils.toArray<HTMLElement>(".challenge-card");

      cards.forEach((card) => {
        const image =
          card.querySelector<HTMLElement>(".challenge-image");

        const arrow =
          card.querySelector<HTMLElement>(".challenge-arrow");

        const title =
          card.querySelector<HTMLElement>(".challenge-title");

        if (!image || !arrow || !title) return;

        const handleEnter = () => {
          gsap.to(image, {
            scale: 1.045,
            duration: 0.7,
            ease: "power3.out",
          });

          gsap.to(arrow, {
            x: 4,
            y: -4,
            duration: 0.35,
            ease: "power3.out",
          });

          gsap.to(title, {
            x: 4,
            duration: 0.35,
            ease: "power3.out",
          });
        };

        const handleLeave = () => {
          gsap.to(image, {
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
          });

          gsap.to(arrow, {
            x: 0,
            y: 0,
            duration: 0.35,
            ease: "power3.out",
          });

          gsap.to(title, {
            x: 0,
            duration: 0.35,
            ease: "power3.out",
          });
        };

        card.addEventListener("mouseenter", handleEnter);
        card.addEventListener("mouseleave", handleLeave);
        card.addEventListener("focusin", handleEnter);
        card.addEventListener("focusout", handleLeave);

        return () => {
          card.removeEventListener(
            "mouseenter",
            handleEnter
          );

          card.removeEventListener(
            "mouseleave",
            handleLeave
          );

          card.removeEventListener(
            "focusin",
            handleEnter
          );

          card.removeEventListener(
            "focusout",
            handleLeave
          );
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
  
<section
  ref={sectionRef}
  className="
    relative
    isolate
    w-full
    overflow-hidden
    bg-[#faf9f7]
    px-5
    py-24
    sm:px-8
    sm:py-32
    lg:px-12
    lg:py-40
  "
>
   <Image
    src="/assets/industries/ind-challenge.webp"
    alt=""
    fill
    priority
    aria-hidden="true"
    sizes="100vw"
    className="
      pointer-events-none
      absolute
      inset-0
      z-0
      h-full
      w-full
      object-cover
    "
  />

  {/* OPTIONAL DARK/BLUE OVERLAY */}
  <div className="absolute inset-0 z-[1] bg-black/20" />
  {/* <video
    className="
      pointer-events-none
      absolute
      inset-0
      z-0
      block
      h-full
      w-full
      object-cover
    "
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    aria-hidden="true"
  >
    <source
      src="/assets/industries/ind-challenge.webm"
      type="video/webm"
    />

    <source
      src="/assets/industries/ind-challenge.mp4"
      type="video/mp4"
    />
  </video> */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      inset-0
      z-[1]
      bg-white/10
    "
  />

  <div className="relative z-10 mx-auto max-w-[1660px]">

        {/* =====================================================
            INTRO
        ====================================================== */}

        <div className="mx-auto max-w-[1600px] text-center">

          
         

          {/* Main heading */}
          <h2
            className="
              challenge-reveal
              mx-auto
              mt-8
              max-w-[1150px]
             font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-white

                md:text-[2.8rem]

                lg:text-7xl
                lg:leading-[1.25]
             
            "
          >
            {data.whereWeHelp.title}
          </h2>

          {/* Intro */}
          {data.whereWeHelp.intro && (
            <p
              className="
                challenge-reveal
                mx-auto
                mt-7
                max-w-[720px]
                text-[14px]
                font-[450]
                leading-[1.6]
                tracking-[-0.01em]
                text-white/95
                sm:text-[18px]
                lg:text-[18px]
              "
            >
              {data.whereWeHelp.intro}
            </p>
          )}

          {/* CTA */}
          {/* <a
            href="#applications"
            className="
              challenge-reveal
              group
              mt-8
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#202020]
              px-5
              py-3
              text-[13px]
              font-[500]
              tracking-[-0.01em]
              text-white
              transition-colors
              duration-300
            ">
            <span>Explore applications</span>

            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              className="
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a> */}
        </div>

        {/* =====================================================
            3D CAPABILITY CARDS
        ====================================================== */}

        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-12
            sm:mt-24
            md:grid-cols-3
            md:gap-8
            lg:mt-32
            lg:gap-12
            xl:gap-20
          "
        >
          {data.whereWeHelp.items.map((item, index) => (
            <article
              key={item.title}
              tabIndex={0}
              className="
                challenge-reveal
                challenge-card
                
              "
            >

           

          {/* =================================================
    NUMBER
================================================= */}

<div
  className="
   flex items-center  gap-3
  "
>
  <span
    className="
      challenge-number
      font-sans
      text-7xl
      font-light
      leading-none
      tracking-[-0.09em]
      text-white/90
      transition-transform
      duration-700
      ease-out
      group-hover:scale-[1.04]
      lg:text-8xl
    "
  >
    {String(index + 1).padStart(2, "0")}
  </span>
</div>

              {/* =================================================
                  CARD CONTENT
              ================================================== */}
<div className="flex flex-col justify-center px-1.5 pb-1.5 lg:mt-10">

  {/* Title */}
  <h3
    className="
      challenge-title
      max-w-[500px]
      font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-white

                md:text-[2.8rem]

                lg:text-4xl
                lg:leading-[1.25]
                capitalize
    "
  >
    {item.title}
  </h3>

  {/* Description */}
  <p
    className="
      mt-4
      max-w-[380px]
      text-[15px]
      font-[450]
      leading-[1.6]
      tracking-[-0.01em]
      text-white/85
      sm:text-[16px]
      lg:text-[18px]
    "
  >
    {item.description}
  </p>

</div>
            </article>
          ))}
        </div>



      </div>
    </section>
  );
}