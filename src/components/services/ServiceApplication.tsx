
"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";
import type { ServiceData } from "@/data/services/services";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type ServiceApplicationsProps = {
  service: ServiceData;
};

/* ==========================================================
   APPLICATION IMAGES
========================================================== */


type ApplicationImage = {
  src: string;
  alt: string;
};

const applicationImages: Record<string, ApplicationImage> = {
  // 01 — AI DEVELOPMENT



  // 01 — AI DEVELOPMENT

  "AI Knowledge Assistants": {
    src: "/assets/services/applications/ai-development/ai-knowledge-assistants.webp",
    alt: "AI knowledge assistant helping users retrieve relevant information from business knowledge sources",
  },

  "Document Intelligence": {
    src: "/assets/services/applications/ai-development/document-intelligence.webp",
    alt: "AI-powered document analysis and automated information extraction",
  },

  "Recommendation Systems": {
    src: "/assets/services/applications/ai-development/recommendation-systems.webp",
    alt: "AI recommendation system delivering relevant products and personalized suggestions",
  },

  "Decision Support": {
    src: "/assets/services/applications/ai-development/decision-support.webp",
    alt: "AI-powered decision support using business data and predictive insights",
  },

  "Intelligent Customer Experiences": {
    src: "/assets/services/applications/ai-development/intelligent-customer-experiences.webp",
    alt: "Intelligent AI solutions creating personalized and responsive customer experiences",
  },

  "AI-Powered Internal Tools": {
    src: "/assets/services/applications/ai-development/ai-powered-internal-tools.webp",
    alt: "AI-powered internal tools streamlining business operations and employee workflows",
  },

  // 02 — AI CHATBOT DEVELOPMENT

  "24/7 Customer Support": {
    src: "/assets/services/applications/ai-chatbot-development/customer-support.webp",
    alt: "AI customer support assistant providing automated assistance around the clock",
  },

  "Lead Qualification": {
    src: "/assets/services/applications/ai-chatbot-development/lead-qualification.webp",
    alt: "AI chatbot qualifying potential customers based on their needs and business requirements",
  },

  "Product Assistance": {
    src: "/assets/services/applications/ai-chatbot-development/product-assistance.webp",
    alt: "AI product assistant helping customers explore products and find relevant information",
  },

  "Internal Knowledge Assistant": {
    src: "/assets/services/applications/ai-chatbot-development/internal-knowledge-assistant.webp",
    alt: "Internal AI assistant providing employees with quick access to company knowledge",
  },

  "WhatsApp Business Assistant": {
    src: "/assets/services/applications/ai-chatbot-development/whatsApp-business-assistant.webp",
    alt: "AI-powered WhatsApp assistant automating business conversations and customer interactions",
  },

  // 03 — AI AUTOMATION

  "Sales Automation": {
    src: "/assets/services/applications/ai-automation/sales-automation.webp",
    alt: "AI-powered sales automation managing leads, follow-ups and sales workflows",
  },

  "Business Process Automation": {
    src: "/assets/services/applications/ai-automation/business-process-automation.webp",
    alt: "Automated business workflows connecting tasks and processes to improve operational efficiency",
  },

  "Document Processing": {
    src: "/assets/services/applications/ai-automation/document-processing.webp",
    alt: "Automated document processing using AI for data extraction and classification",
  },

  "Customer Operations": {
    src: "/assets/services/applications/ai-automation/customer-operations.webp",
    alt: "AI automation supporting customer operations, service requests and routine interactions",
  },

  // 04 — AI SAAS DEVELOPMENT

  "AI Productivity Platforms": {
    src: "/assets/services/applications/ai-saas-development/ai-productivity-platform.webp",
    alt: "AI-powered productivity platform helping teams manage tasks and streamline daily work",
  },

  "Vertical AI Products": {
    src: "/assets/services/applications/ai-saas-development/vertical-ai-products.webp",
    alt: "Industry-specific AI products designed to address specialized business requirements",
  },

  "AI Analytics Platforms": {
    src: "/assets/services/applications/ai-saas-development/ai-analytics-platform.webp",
    alt: "AI analytics platform transforming business data into insights and predictive intelligence",
  },

  "AI Workflow Products": {
    src: "/assets/services/applications/ai-saas-development/ai-workflow-products.webp",
    alt: "AI-powered workflow platform connecting tasks and automating business processes",
  },

  // 05 — MACHINE LEARNING DEVELOPMENT

  "Demand Forecasting": {
    src: "/assets/services/applications/machine-learning-development/demand-forecasting.webp",
    alt: "Machine learning model forecasting demand using historical data and predictive analysis",
  },

  "Customer Prediction": {
    src: "/assets/services/applications/machine-learning-development/customer-prediction.webp",
    alt: "Machine learning insights predicting customer behavior and purchasing patterns",
  },

  "Risk Detection": {
    src: "/assets/services/applications/machine-learning-development/risk-detection.webp",
    alt: "Machine learning system identifying potential risks and unusual patterns in business data",
  },

  "Image Intelligence": {
    src: "/assets/services/applications/machine-learning-development/image-intelligence.webp",
    alt: "AI-powered image analysis identifying objects, patterns and visual information",
  },

  // 06 — WEB & SOFTWARE DEVELOPMENT

  "Business Platforms": {
    src: "/assets/services/applications/web-application-development/business-platform.webp",
    alt: "Custom business platform connecting essential operations and management workflows",
  },

  "Customer Portals": {
    src: "/assets/services/applications/web-application-development/customer-portals.webp",
    alt: "Customer portal providing secure access to services, accounts and business information",
  },

  "SaaS Applications": {
    src: "/assets/services/applications/web-application-development/saas-application.webp",
    alt: "Custom SaaS application designed to deliver scalable software services online",
  },

  "Internal Tools": {
    src: "/assets/services/applications/web-application-development/internal-tools.webp",
    alt: "Custom internal software tools supporting team collaboration and business operations",
  },

  "Corporate Websites": {
    src: "/assets/services/applications/web-application-development/corporate-website.webp",
    alt: "Professional corporate website presenting a company's services, expertise and brand",
  },

  // 07 — AI CONSULTING

  "AI Readiness": {
    src: "/assets/services/applications/ai-consulting/ai-readiness.webp",
    alt: "AI readiness assessment evaluating business capabilities and opportunities for AI adoption",
  },

  "Process Assessment": {
    src: "/assets/services/applications/ai-consulting/process-assessment.webp",
    alt: "Business process assessment identifying opportunities for AI integration and automation",
  },

  "AI Product Discovery": {
    src: "/assets/services/applications/ai-consulting/ai-product-discovery.webp",
    alt: "AI product discovery identifying practical use cases and opportunities for AI solutions",
  },

  "Technology Selection": {
    src: "/assets/services/applications/ai-consulting/technology-selection.webp",
    alt: "AI technology selection matching development tools and frameworks to business requirements",
  },
};




/* ==========================================================
   FALLBACK IMAGE
========================================================== */

const fallbackApplicationImage =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85";

/* ==========================================================
   COMPONENT
========================================================== */

export default function ServiceApplications({
  service,
}: ServiceApplicationsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const applications = service.applications ?? [];

  // Keep the selected index valid when the service changes.
  const safeActiveIndex = Math.min(
    activeIndex,
    Math.max(applications.length - 1, 0)
  );

  const application = applications[safeActiveIndex];

  /* ==========================================================
     GSAP INTRO ANIMATION
  ========================================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-application-heading]",
        { y: 28, opacity: 0 },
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

      gsap.fromTo(
        "[data-application-panel]",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  /* ==========================================================
     SELECT APPLICATION
  ========================================================== */

  function selectApplication(index: number) {
    if (index === safeActiveIndex) return;

    setActiveIndex(index);

    requestAnimationFrame(() => {
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { opacity: 0.55, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0.4, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          }
        );
      }
    });
  }

  /* ==========================================================
     APPLICATION IMAGE
  ========================================================== */

const image =
  applicationImages[application.title] ?? {
    src: fallbackApplicationImage,
    alt: `${application.title} business application`,
  };
  if (!application) return null;

  return (
    <section
      ref={sectionRef}
      id="applications"
      className="relative overflow-hidden bg-white py-10 text-[#17191f] lg:pb-30"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}

        <div
          data-application-heading
          className="mb-14 text-center sm:mb-20 lg:mb-24"
        >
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
            AI applied to real business needs
          </h2>
        </div>

        {/* MAIN SPLIT LAYOUT */}

        <div className="grid items-start gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 xl:gap-28">

          {/* LEFT: APPLICATION SELECTOR + CONTENT */}

          <div
            data-application-panel
            className="min-w-0"
          >
            <div className="border-t border-[#25272d]">
              {applications.map((item, index) => {
                const isActive = index === safeActiveIndex;

                return (
                  <button
                    key={`${item.title}-${index}`}
                    type="button"
                    onClick={() => selectApplication(index)}
                    aria-pressed={isActive}
                    className={`group relative block w-full border-b border-[#d9d9dc] py-5 text-left transition-colors duration-300 sm:py-6 ${
                      isActive
                        ? "border-b-[#25272d]"
                        : "hover:bg-[#f8f9fc]"
                    }`}
                  >
                    {/* ACTIVE ACCENT */}

                    <span
                      className={`
                        absolute
                        left-0
                        top-0
                        h-[3px]
                        transition-all
                        duration-500
                        ${isActive ? "w-full" : "w-0"}
                      `}
                      style={{
                        background:
                          "linear-gradient(90deg, #FF765F 0%, #D66F9C 50%, #536FCE 100%)",
                      }}
                    />

                    {/* TITLE */}

                    <span className="flex items-center justify-between gap-4">
                      <span className="text-2xl font-normal tracking-[-0.04em] transition-colors duration-300 sm:text-[28px]">
                        {item.title}
                      </span>
                    </span>

                    {/* ACTIVE EXPANSION */}

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isActive
                          ? "mt-5 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          ref={isActive ? contentRef : undefined}
                        >
                          {/* DESCRIPTION */}

                          <p className="max-w-xl text-sm leading-7 text-[#101827] sm:text-[22px]">
                            {item.description}
                          </p>

                          {/* APPLICATION OUTCOME */}

                          {item.outcome && (
                            <div className="mt-5">
                              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#777980]">
                                Outcome
                              </div>

                              <div className="flex items-start gap-3 text-[13px] leading-6 text-[#000000] sm:text-[16px]">
                                <CheckCircle2
                                  size={17}
                                  strokeWidth={1.7}
                                  className="mt-1 shrink-0 text-[#000000]"
                                />

                                <span>{item.outcome}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: DYNAMIC APPLICATION IMAGE */}

          <div
            data-application-panel
            className="min-w-0 lg:sticky lg:top-24"
          >
            <div
              ref={visualRef}
              className="relative aspect-[4/5] max-h-[660px] overflow-hidden rounded-[22px] border border-[#d9def0] bg-[#e9ecf8] sm:rounded-[28px] lg:aspect-[4/4.5]"
            >
             <Image
  key={application.title}
  src={image.src}
  alt={image.alt}
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover transition-opacity duration-500"
  loading="lazy"
/>

              {/* IMAGE OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#101b35]/75 via-[#101b35]/10 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
