
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { SolutionData } from "@/data/solutions/solutions";

gsap.registerPlugin(ScrollTrigger);

export const implementationImages: Record<string, string> = {
  // Customer Support
  "AI conversation layer":
    "/assets/solutions/implementation/customer-support/ai-conversation-layer.webp",
  "Knowledge and retrieval":
    "/assets/solutions/implementation/customer-support/knowledge-retrieval.webp",
  "System integrations":
    "/assets/solutions/implementation/customer-support/system-integrations.webp",
  "Human handoff":
    "/assets/solutions/implementation/customer-support/human-handoff.webp",

  // Lead Qualification
  "Lead capture":
    "/assets/solutions/implementation/lead-qualification/lead-capture.webp",
  "AI qualification":
    "/assets/solutions/implementation/lead-qualification/ai-qualification.webp",
  "CRM integration":
    "/assets/solutions/implementation/lead-qualification/crm-integration.webp",
  "Sales routing":
    "/assets/solutions/implementation/lead-qualification/sales-routing.webp",

  // WhatsApp Assistant
  "WhatsApp conversation layer":
    "/assets/solutions/implementation/whatsapp-assistant/whatsapp-conversation-layer.webp",
  "Business integrations":
    "/assets/solutions/implementation/whatsapp-assistant/business-integrations.webp",
  "Human escalation":
    "/assets/solutions/implementation/whatsapp-assistant/human-escalation.webp",

  // Sales Automation
  "CRM automation":
    "/assets/solutions/implementation/sales-automation/crm-automation.webp",
  "Lead routing":
    "/assets/solutions/implementation/sales-automation/lead-routing.webp",
  "AI-assisted preparation":
    "/assets/solutions/implementation/sales-automation/ai-assisted-preparation.webp",
  "Workflow monitoring":
    "/assets/solutions/implementation/sales-automation/workflow-monitoring.webp",

  // Business Process Automation
  "Workflow orchestration":
    "/assets/solutions/implementation/business-process-automation/workflow-orchestration.webp",
  "API & System Integrations":
    "/assets/solutions/implementation/business-process-automation/api-system-integrations.webp",
  "Intelligent Processing":
    "/assets/solutions/implementation/business-process-automation/intelligent-processing.webp",
  "Monitoring & Exception Handling":
    "/assets/solutions/implementation/business-process-automation/monitoring-exception-handling.webp",

  // Knowledge Assistant
  "Knowledge ingestion":
    "/assets/solutions/implementation/knowledge-assistant/knowledge-ingestion.webp",
  "RAG and retrieval":
    "/assets/solutions/implementation/knowledge-assistant/rag-retrieval.webp",
  "Access control":
    "/assets/solutions/implementation/knowledge-assistant/access-control.webp",
  "Source-aware interface":
    "/assets/solutions/implementation/knowledge-assistant/source-aware-interface.webp",

  // Recommendation Systems
  "Data pipeline":
    "/assets/solutions/implementation/recommendation-systems/data-pipeline.webp",
  "Recommendation engine":
    "/assets/solutions/implementation/recommendation-systems/recommendation-engine.webp",
  "Business filtering":
    "/assets/solutions/implementation/recommendation-systems/business-filtering.webp",
  "Product integration":
    "/assets/solutions/implementation/recommendation-systems/product-integration.webp",

  // Custom AI Platforms
  "AI product experience":
    "/assets/solutions/implementation/custom-ai-platforms/ai-product-experience.webp",
  "AI and data layer":
    "/assets/solutions/implementation/custom-ai-platforms/ai-data-layer.webp",
  "Operational controls":
    "/assets/solutions/implementation/custom-ai-platforms/operational-controls.webp",
};

type Props = {
  solution: SolutionData;
};

export default function SolutionImplementation({ solution }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(
        ".implementation-card"
      );

      gsap.fromTo(
        items,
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
            start: "top 75%",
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
      className="mt-10 bg-transparent !pt-8 !pb-10 lg:py-20"
    >
      <div className="relative mx-auto w-full max-w-[1600px] px-6">
        {/* INTRO */}
        <div className="mx-auto mb-10 flex max-w-5xl flex-col items-center justify-center text-center md:mb-20 md:mt-12">
          <div className="flex flex-col">
            <h2
              className="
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
              {solution.implementation.title}
            </h2>

            <p
              className="
                mx-auto
                mt-7
                max-w-[720px]
                text-[16px]
                leading-[1.7]
                text-[#101827]
                sm:text-[18px]
                sm:leading-8
              "
            >
              {solution.implementation.description}
            </p>
          </div>
        </div>

        {/* IMPLEMENTATION CARDS */}
        <div className="relative z-0">
          <div className="pointer-events-none absolute inset-0 -top-[80%] -bottom-[20%] opacity-30" />

          <div className="overflow-x-hidden lg:px-15">
            <div
              className="
                mt-10
                grid
                w-full
                grid-cols-1
                gap-x-6
                gap-y-10
                md:grid-cols-2
                lg:grid-cols-3
              "
            >
              {solution.implementation.items.map((item, index) => {
                const imageSrc = implementationImages[item.title];

                return (
                  <article
                    key={`${item.number}-${index}`}
                    className="
                      implementation-card
                      group
                      block
                      w-full
                      opacity-0
                    "
                  >
                    {/* IMAGE */}
                    <div
                      className="
                        relative
                        z-10
                        aspect-[389/243]
                        w-full
                        overflow-hidden
                        rounded-lg
                        bg-[#f3f3f3]
                      "
                    >
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={item.title}
                          fill
                          loading="lazy"
                          sizes="
                            (max-width: 767px) 100vw,
                            (max-width: 1023px) 50vw,
                            33vw
                          "
                          className="
                            object-cover
                            transition-transform
                            duration-700
                            ease-[cubic-bezier(0.16,1,0.3,1)]
                            group-hover:scale-[1.035]
                          "
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#f3f3f3]">
                          <span className="text-sm text-[#8b929d]">
                            Image coming soon
                          </span>
                        </div>
                      )}

                      {/* STEP NUMBER */}
                      <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                        <span className="font-mono text-[11px] tracking-[0.12em] text-white mix-blend-difference">
                          {item.number}
                        </span>
                      </div>
                    </div>

                    {/* IMPLEMENTATION INFORMATION */}
                    <div className="relative z-20 pt-6">
                      <p className="text-sm font-medium leading-[1.71] text-[#8c5d95]">
                        IMPLEMENTATION
                      </p>

                      <h3
                        className="
                          mt-1
                          line-clamp-2
                          font-sans
                          text-2xl
                          font-normal
                          leading-[1.33]
                          tracking-[-0.025em]
                          text-black
                          capitalize
                        "
                      >
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-[400px] text-[15px] leading-[1.7] text-[#101827]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
