"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
 
  Brain,
  Database,
  ShieldCheck,
} from "lucide-react";

import type { IndustryPageData } from "@/data/industries/industries";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  data: IndustryPageData;
};

const pointIcons = [Brain, Database, ShieldCheck];

export default function IndustryOpening({ data }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".opening-reveal");

      gsap.from(items, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
       
        px-5
        py-24
        sm:px-8
        sm:py-28
        md:px-10
        md:py-32
        lg:px-12
         lg:py-20
        xl:px-16
        2xl:px-20
      "
    >
      <div className="mx-auto max-w-[1660px]">

        {/* SECTION META */}

      

        {/* MAIN INTRO */}

        <div
          className="
            mt-12
           
            sm:mt-14
            lg:mt-16
            
            lg:gap-20
          "
        >
          <h2
            className="
              opening-reveal
              max-w-[1280px]
               
              font-sans
                text-2xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-black

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]
            "
          >
            {data.opening.title}
          </h2>

        
        </div>

        {/* THREE POINTS */}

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
          {data.opening.points.map((point, index) => {
            const Icon = pointIcons[index % pointIcons.length];

            return (
              <article
                key={point.title}
                className="opening-reveal group"
              >
           

                <div className="flex items-center  gap-3">
                  

                  <Icon
                    size={96}
                    strokeWidth={1}
                    className="
                      text-[#29443B]
                      transition-transform
                      duration-500
                      group-hover:-translate-y-0.5
                      
                    "
                  />
                </div>

                {/* TITLE */}

                <h3
                  className="
                    mt-14
                    max-w-[500px]
                   font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-3xl
                lg:leading-[1.25]
                capitalize
                  "
                >
                  {point.title}
                </h3>

                {/* DESCRIPTION */}

                <p
                  className="
                  
                    mt-4
                    max-w-[500px]
                    text-[15px]
                    font-[450]
                    leading-[1.6]
                    tracking-[-0.01em]
                    text-[#101827]
                    sm:text-[16px]
                  
                    lg:text-[18px]
                    
                  "
                >
                  {point.description}
                </p>

               
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}