"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import type {
  ExpertisePage,
  ExpertiseCapability,
} from "@/data/expertise/expertise";

gsap.registerPlugin(ScrollTrigger);

type ExpertiseCapabilitiesProps = {
  expertise: ExpertisePage;
};

/* ============================================================
   CAPABILITY IMAGES

   Temporary Unsplash images.
   Replace these URLs later with your actual assets.

   The key is the capability title from expertise.ts.
============================================================ */

const capabilityImages: Record<string, string> = {
  /* ==========================================================
     GENERATIVE AI
  ========================================================== */

  "Content generation":
    "/assets/expertise/capabilities/generative-ai/content-generation.webp",

  "Summarisation":
    "/assets/expertise/capabilities/generative-ai/summarisation.webp",

  "Information extraction":
    "/assets/expertise/capabilities/generative-ai/information-extraction.webp",

  "Conversational applications":
    "/assets/expertise/capabilities/generative-ai/conversational-applications.webp",

  "Knowledge assistance":
    "/assets/expertise/capabilities/generative-ai/knowledge-assistance.webp",

  "AI-powered workflows":
    "/assets/expertise/capabilities/generative-ai/aI-powered-workflows.webp",

  /* ==========================================================
     AI AGENTS
  ========================================================== */

  "Tool use":
    "/assets/expertise/capabilities/ai-agents/tool-use.webp",

  "Task orchestration":
    "/assets/expertise/capabilities/ai-agents/task-orchestration.webp",

  "Workflow execution":
    "/assets/expertise/capabilities/ai-agents/workflow-execution.webp",

  "Context management":
    "/assets/expertise/capabilities/ai-agents/context-management.webp",

  "Human handoff":
    "/assets/expertise/capabilities/ai-agents/human-handoff.webp",

  "Action control":
    "/assets/expertise/capabilities/ai-agents/action-control.webp",

  /* ==========================================================
     RAG
  ========================================================== */
  
  "Knowledge retrieval":
  "/assets/expertise/capabilities/rag/knowledge-retrieval.webp",
  
    "Document search":
      "/assets/expertise/capabilities/rag/document-search.webp",

  "Grounded answers":
    "/assets/expertise/capabilities/rag/grounded-answers.webp",

  "Source references":
    "/assets/expertise/capabilities/rag/source-references.webp",

  "Permission-aware retrieval":
    "/assets/expertise/capabilities/rag/permission-aware-retrieval.webp",

  "Knowledge maintenance":
    "/assets/expertise/capabilities/rag/knowledge-maintenance.webp",

  /* ==========================================================
     MACHINE LEARNING
  ========================================================== */

  "Classification":
    "/assets/expertise/capabilities/machine-learning/classification.webp",

  "Regression":
    "/assets/expertise/capabilities/machine-learning/regression.webp",

  "Forecasting":
    "/assets/expertise/capabilities/machine-learning/forecasting.webp",

  "Anomaly Detection":
    "/assets/expertise/capabilities/machine-learning/anomaly-detection.webp",

  "Recommendation":
    "/assets/expertise/capabilities/machine-learning/recommendation.webp",

  "Prediction Systems":
    "/assets/expertise/capabilities/machine-learning/prediction-systems.webp",

  /* ==========================================================
     DEEP LEARNING
  ========================================================== */

  "Representation Learning":
    "/assets/expertise/capabilities/deep-learning/representation-learning.webp",

  "Image Models":
    "/assets/expertise/capabilities/deep-learning/image-models.webp",

  "Sequence Models":
    "/assets/expertise/capabilities/deep-learning/sequence-models.webp",

  "Model Training":
    "/assets/expertise/capabilities/deep-learning/model-training.webp",

  "Transfer Learning":
    "/assets/expertise/capabilities/deep-learning/transfer-learning.webp",

  "Inference Systems":
    "/assets/expertise/capabilities/deep-learning/inference-systems.webp",

  /* ==========================================================
     COMPUTER VISION
  ========================================================== */

  "Object Detection":
    "/assets/expertise/capabilities/computer-vision/object-detection.webp",

  "Image Classification":
    "/assets/expertise/capabilities/computer-vision/image-classification.webp",

  "OCR":
    "/assets/expertise/capabilities/computer-vision/ocr.webp",

  "Visual Inspection":
    "/assets/expertise/capabilities/computer-vision/visual-inspection.webp",

  "Image Analysis":
    "/assets/expertise/capabilities/computer-vision/image-analysis.webp",

  "Video Analysis":
    "/assets/expertise/capabilities/computer-vision/video-analysis.webp",

  /* ==========================================================
     PREDICTIVE ANALYTICS
  ========================================================== */

  "Time-Series Forecasting":
    "/assets/expertise/capabilities/predictive-analytics/forecasting.webp",
    
    "Risk Prediction":
    "/assets/expertise/capabilities/predictive-analytics/risk-prediction.webp",
    
    "Customer Prediction":
    "/assets/expertise/capabilities/predictive-analytics/customer-prediction.webp",
    
    
    "Trend Analysis":
    "/assets/expertise/capabilities/predictive-analytics/trend-analysis.webp",
    
    "Demand Analytics":
    "/assets/expertise/capabilities/predictive-analytics/demand-analytics.webp",

  "Decision Support":
    "/assets/expertise/capabilities/predictive-analytics/decision-support.webp",

  /* ==========================================================
     WORKFLOW AUTOMATION
  ========================================================== */

  "Process Automation":
    "/assets/expertise/capabilities/workflow-automation/process-automation.webp",

  "API Integration":
    "/assets/expertise/capabilities/workflow-automation/api-integration.webp",

  "Event-driven Workflows":
    "/assets/expertise/capabilities/workflow-automation/event-driven-workflow.webp",

  "Data Synchronisation":
    "/assets/expertise/capabilities/workflow-automation/data-synchronisation.webp",

  "Human Escalation":
    "/assets/expertise/capabilities/workflow-automation/human-escalation.webp",

  "Workflow Monitoring":
    "/assets/expertise/capabilities/workflow-automation/workflow-monitoring.webp",
};

/* ============================================================
   FALLBACK IMAGE
============================================================ */

const fallbackCapabilityImage =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85";

/* ============================================================
   COMPONENT
============================================================ */

export default function ExpertiseCapabilities({
  expertise,
}: ExpertiseCapabilitiesProps) {
  const items = expertise.capabilities;

  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeItem = items[activeIndex];

  /* ============================================================
     GSAP INTRO
  ============================================================ */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-capability-heading]",
        {
          y: 28,
          opacity: 0,
        },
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
        "[data-capability-panel]",
        {
          y: 32,
          opacity: 0,
        },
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

  /* ============================================================
     SELECT CAPABILITY
  ============================================================ */

  function selectCapability(index: number) {
    if (index === activeIndex) return;

    setActiveIndex(index);

    requestAnimationFrame(() => {
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          {
            opacity: 0.45,
            y: 8,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          {
            opacity: 0.4,
            y: 8,
          },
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

  /* ============================================================
     IMAGE
  ============================================================ */

  const getCapabilityImage = (title: string) => {
    return (
      capabilityImages[title] ||
      fallbackCapabilityImage
    );
  };

  if (!activeItem) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="
        relative
        overflow-hidden
        bg-white
        py-20
        text-[#17191f]

        sm:py-28

        lg:py-32
      "
    >
      <div
        className="
          mx-auto
          max-w-[1600px]
          px-5

          sm:px-8

          lg:px-12
        "
      >

        {/* ==========================================================
            SECTION HEADING
        ========================================================== */}

        <div
          data-capability-heading
          className="
            mb-14
            text-center

            sm:mb-20

            lg:mb-24
          "
        >
          <h2
            className="
              font-sans
              text-3xl
              font-normal
              leading-snug
              tracking-[-0.035em]
              text-[#17191c]

              md:text-[2.8rem]

              lg:text-6xl
              lg:leading-[1.25]
            "
          >
            Capabilities built around the task
          </h2>
        </div>

        {/* ==========================================================
            MAIN SPLIT LAYOUT
        ========================================================== */}

        <div
          className="
            grid
            items-start
            gap-12

            lg:grid-cols-[1.12fr_0.88fr]
            lg:gap-20

            xl:gap-28
          "
        >

          {/* ========================================================
              LEFT — CAPABILITY SELECTOR
          ======================================================== */}

          <div
            data-capability-panel
            className="min-w-0"
          >

            <div
              className="
                border-t
                border-[#25272d]
              "
            >

              {items.map((item, index) => {
                const isActive =
                  index === activeIndex;

                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() =>
                      selectCapability(index)
                    }
                    aria-pressed={isActive}
                    className={`
                      group
                      relative
                      block
                      w-full
                      border-b
                      border-[#d9d9dc]
                      py-5
                      text-left
                      transition-colors
                      duration-300

                      sm:py-6

                      ${
                        isActive
                          ? "border-b-[#25272d]"
                          : "hover:bg-[#f8f9fc]"
                      }
                    `}
                  >

                    {/* =================================================
                        ACTIVE ACCENT
                    ================================================= */}

                    <span
                      className={`
                        absolute
                        left-0
                        top-0
                        h-[3px]
                        transition-all
                        duration-500

                        ${
                          isActive
                            ? "w-full"
                            : "w-0"
                        }
                      `}
                      style={{
                        background:
                          "linear-gradient(90deg, #FF765F 0%, #D66F9C 50%, #536FCE 100%)",
                      }}
                    />

                    {/* =================================================
                        TITLE
                    ================================================= */}

                    <span
                      className="
                        flex
                        items-center
                        justify-between
                        gap-4
                      "
                    >

                      <span
                        className="
                          text-xl
                          font-normal
                          tracking-[-0.04em]
                          transition-colors
                          duration-300

                          sm:text-[28px]
                        "
                      >
                        {item.title}
                      </span>

                      <span
                        className={`
                          shrink-0
                          transition-all
                          duration-300

                          ${
                            isActive
                              ? "translate-x-0 opacity-100"
                              : "-translate-x-2 opacity-0"
                          }
                        `}
                      >
                        <ArrowRight
                          size={20}
                          strokeWidth={1.4}
                        />
                      </span>

                    </span>

                    {/* =================================================
                        ACTIVE DESCRIPTION
                    ================================================= */}

                    <div
                      className={`
                        grid
                        transition-[grid-template-rows,opacity]
                        duration-300
                        ease-out

                        ${
                          isActive
                            ? "mt-5 grid-rows-[1fr] opacity-100"
                            : "mt-0 grid-rows-[0fr] opacity-0"
                        }
                      `}
                    >

                      <div className="overflow-hidden">

                        <div
                          ref={
                            isActive
                              ? contentRef
                              : undefined
                          }
                        >

                          <p
                            className="
                              max-w-xl
                              text-sm
                              leading-7
                              text-[#000000]

                              sm:text-[20px]
                              sm:leading-[1.55]
                            "
                          >
                            {item.description}
                          </p>

                          {/* =================================================
                              CAPABILITY RESULT
                          ================================================= */}

                          <div
                            className="
                              mt-5
                              flex
                              items-start
                              gap-3
                              text-[13px]
                              leading-6
                              text-[#000000]

                              sm:text-[15px]
                            "
                          >
                            <CheckCircle2
                              size={17}
                              strokeWidth={1.7}
                              className="
                                mt-1
                                shrink-0
                                text-[#101827]
                              "
                            />

                            <span>
                              Built around a defined
                              application requirement
                              and measurable result.
                            </span>
                          </div>

                        </div>

                      </div>

                    </div>

                  </button>
                );
              })}

            </div>

          </div>

          {/* ========================================================
              RIGHT — DYNAMIC IMAGE
          ======================================================== */}

          <div
            data-capability-panel
            className="
              min-w-0

              lg:sticky
              lg:top-24
            "
          >

            <div
              ref={visualRef}
              className="
                relative
                aspect-[4/5]
                max-h-[660px]
                overflow-hidden
                rounded-[22px]
                border
                border-[#d9def0]
                bg-[#e9ecf8]

                sm:rounded-[28px]

                lg:aspect-[4/4.5]
              "
            >

              <img
                key={activeItem.title}
                src={getCapabilityImage(
                  activeItem.title
                )}
                alt={`${activeItem.title} capability`}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover

                  transition-opacity
                  duration-500
                "
                loading="lazy"
              />

              {/* =====================================================
                  IMAGE OVERLAY
              ===================================================== */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#101b35]/75
                  via-[#101b35]/10
                  to-transparent
                "
              />

              {/* =====================================================
                  IMAGE LABEL
              ===================================================== */}
              {/* 
              <div
                className="
                  absolute
                  bottom-6
                  left-6
                  right-6
                  z-10

                  sm:bottom-8
                  sm:left-8
                  sm:right-8
                "
              >

                <div
                  className="
                    mb-3
                    font-mono
                    text-[10px]
                    tracking-[0.12em]
                    text-white/60
                  "
                >
                  {activeItem.number}
                </div>

                <h3
                  className="
                    max-w-[500px]
                    text-2xl
                    font-normal
                    tracking-[-0.04em]
                    text-white

                    sm:text-3xl

                    lg:text-[38px]
                    lg:leading-[1]
                  "
                >
                  {activeItem.title}
                </h3>

              </div> */}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}