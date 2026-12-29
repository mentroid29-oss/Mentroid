
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import {
  serviceList,
  type ServiceData,
} from "@/data/services/services";
 import Image from "next/image";
gsap.registerPlugin(ScrollTrigger);

type Props = {
  service: ServiceData;
};

/* ============================================================
   TECHNOLOGY LOGOS
============================================================ */

const technologyLogos: Record<string, string> = {
  /* AI / ML */
  OpenAI: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/codex/codex-plain.svg",
  Anthropic: "https://cdn.simpleicons.org/anthropic",
  Gemini: "https://cdn.simpleicons.org/googlegemini",
  "Google Gemini": "https://cdn.simpleicons.org/googlegemini",
  PyTorch: "https://cdn.simpleicons.org/pytorch",
  TensorFlow: "https://cdn.simpleicons.org/tensorflow",
  HuggingFace: "https://cdn.simpleicons.org/huggingface",
  "Hugging Face": "https://cdn.simpleicons.org/huggingface",
  LangChain: "https://cdn.simpleicons.org/langchain",

  /* FRONTEND */
  "Next.js": "https://cdn.simpleicons.org/nextdotjs",
  NextJS: "https://cdn.simpleicons.org/nextdotjs",
  React: "https://cdn.simpleicons.org/react",
  TypeScript: "https://cdn.simpleicons.org/typescript",
  JavaScript: "https://cdn.simpleicons.org/javascript",
  "Node.js": "https://cdn.simpleicons.org/nodedotjs",
  NodeJS: "https://cdn.simpleicons.org/nodedotjs",
  Python: "https://cdn.simpleicons.org/python",
  FastAPI: "https://cdn.simpleicons.org/fastapi",
  TailwindCSS: "https://cdn.simpleicons.org/tailwindcss",
  "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss",

  /* DATABASE */
  PostgreSQL: "https://cdn.simpleicons.org/postgresql",
  MongoDB: "https://cdn.simpleicons.org/mongodb",
  MySQL: "https://cdn.simpleicons.org/mysql",
  "SQL Server": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original-wordmark.svg",
  Redis: "https://cdn.simpleicons.org/redis",

  /* CLOUD / INFRASTRUCTURE */
  AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
  Azure: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  Vercel: "https://cdn.simpleicons.org/vercel",
  Docker: "https://cdn.simpleicons.org/docker",
  GitHub: "https://cdn.simpleicons.org/github",
  Kubernetes: "https://cdn.simpleicons.org/kubernetes",
  Terraform: "https://cdn.simpleicons.org/terraform",

  /* DEVELOPMENT */
  GraphQL: "https://cdn.simpleicons.org/graphql",
  Firebase: "https://cdn.simpleicons.org/firebase",
  Supabase: "https://cdn.simpleicons.org/supabase",
  Prisma: "https://cdn.simpleicons.org/prisma",
  Express: "https://cdn.simpleicons.org/express",
  "Express.js": "https://cdn.simpleicons.org/express",
  Redux: "https://cdn.simpleicons.org/redux",
  Figma: "https://cdn.simpleicons.org/figma",
  WordPress: "https://cdn.simpleicons.org/wordpress",
  Shopify: "https://cdn.simpleicons.org/shopify",
  PHP: "https://cdn.simpleicons.org/php",
  Java: "https://cdn.simpleicons.org/openjdk",
  "Spring Boot": "https://cdn.simpleicons.org/springboot",

  /* WEB */
  HTML: "https://cdn.simpleicons.org/html5",
  HTML5: "https://cdn.simpleicons.org/html5",
  CSS: "https://cdn.simpleicons.org/css3",
  CSS3: "https://cdn.simpleicons.org/css3",

  /* OTHER */
  Git: "https://cdn.simpleicons.org/git",
  GitLab: "https://cdn.simpleicons.org/gitlab",
  Bitbucket: "https://cdn.simpleicons.org/bitbucket",
  Vite: "https://cdn.simpleicons.org/vite",
  NPM: "https://cdn.simpleicons.org/npm",
  Yarn: "https://cdn.simpleicons.org/yarn",
  Bun: "https://cdn.simpleicons.org/bun",
  Angular: "https://cdn.simpleicons.org/angular",
  Vue: "https://cdn.simpleicons.org/vuedotjs",
  Nuxt: "https://cdn.simpleicons.org/nuxt",
  NestJS: "https://cdn.simpleicons.org/nestjs",
  Django: "https://cdn.simpleicons.org/django",
  Flask: "https://cdn.simpleicons.org/flask",
  Laravel: "https://cdn.simpleicons.org/laravel",
  Elasticsearch: "https://cdn.simpleicons.org/elasticsearch",
  Kafka: "https://cdn.simpleicons.org/apachekafka",
  Jenkins: "https://cdn.simpleicons.org/jenkins",
};

/* ============================================================
   TECHNOLOGY TILE
============================================================ */

function TechnologyTile({
  technology,
}: {
  technology: string;
}) {
  const logo = technologyLogos[technology];

  // Never display generic fallback symbols.
  if (!logo) return null;

  return (
    <div
      title={technology}
      className="
        group
        flex
        h-[60px]
        w-[60px]
        shrink-0
        items-center
        justify-center
        rounded-[16px]
        border
        border-black/[0.055]
        bg-white
        shadow-[0_8px_28px_rgba(20,30,40,0.055)]
        transition-all
        duration-300

        hover:-translate-y-1
        hover:scale-[1.04]
        hover:shadow-[0_15px_35px_rgba(20,30,40,0.10)]

        sm:h-[68px]
        sm:w-[68px]

        lg:h-[74px]
        lg:w-[74px]
      "
    >
     

<Image
  src={logo}
  alt={`${technology} logo`}
  width={36}
  height={36}
  unoptimized
  className="
    h-7
    w-7
    object-contain
    opacity-80
    transition-all
    duration-300
    group-hover:scale-110
    group-hover:opacity-100
    sm:h-8
    sm:w-8
    lg:h-9
    lg:w-9
  "
/>
    </div>
  );
}

/* ============================================================
   MOVING COLUMN
============================================================ */

function MovingColumn({
  technologies,
  direction,
  duration,
}: {
  technologies: string[];
  direction: "up" | "down";
  duration: number;
}) {
  /*
   * Two identical sets.
   *
   * We animate exactly the height of one set.
   * This gives us a seamless infinite loop.
   */

  const renderSet = (setIndex: number) => (
    <div
      key={`set-${setIndex}`}
      className="
        flex
        flex-col
        items-center
        gap-4
        sm:gap-5
        lg:gap-6
      "
    >
      {technologies.map((technology, index) => (
        <TechnologyTile
          key={`${technology}-${setIndex}-${index}`}
          technology={technology}
        />
      ))}
    </div>
  );

  return (
    <div className="relative h-full overflow-hidden">
      <div
        className={`
          absolute
          left-0
          top-0
          flex
          w-full
          flex-col
          gap-4

          sm:gap-5

          lg:gap-6

          ${
            direction === "up"
              ? "tech-column-up"
              : "tech-column-down"
          }
        `}
        style={
          {
            "--tech-duration": `${duration}s`,
          } as React.CSSProperties
        }
      >
        {renderSet(0)}
        {renderSet(1)}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function ServiceTechnologies({
  service,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* ============================================================
     GSAP ENTRANCE ANIMATION
  ============================================================ */

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      timeline.fromTo(
        contentRef.current,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }
      );

      timeline.fromTo(
        panelRef.current,
        {
          x: 45,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.55"
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  /* ============================================================
     GET COLLECTIVE TECHNOLOGIES FROM ALL SERVICE SLUGS
  ============================================================ */

  const technologies = Array.from(
    new Map(
      serviceList
        .flatMap((serviceItem) =>
          serviceItem.technologies.flatMap(
            (group) => group.technologies
          )
        )
        .flatMap((technology) => {
          const logo = technologyLogos[technology];

          // Include only technologies with an actual logo.
          if (!logo) return [];

          return [[logo, technology] as const];
        })
    ).values()
  );

  /*
   * We need enough technologies for the four columns.
   *
   * If the collective collection has fewer than 16
   * logos, repeat the collection to fill the visual.
   */

  let visualTechnologies = [...technologies];

  if (visualTechnologies.length > 0) {
    while (visualTechnologies.length < 16) {
      visualTechnologies = [
        ...visualTechnologies,
        ...technologies,
      ];
    }
  }

  /*
   * Limit the visual wall.
   */

  visualTechnologies = visualTechnologies.slice(0, 24);

  /* ============================================================
     DISTRIBUTE INTO 4 COLUMNS
  ============================================================ */

  const columns = [
    visualTechnologies.filter(
      (_, index) => index % 4 === 0
    ),

    visualTechnologies.filter(
      (_, index) => index % 4 === 1
    ),

    visualTechnologies.filter(
      (_, index) => index % 4 === 2
    ),

    visualTechnologies.filter(
      (_, index) => index % 4 === 3
    ),
  ];

  return (
    <>
      {/* ========================================================
          GLOBAL MARQUEE CSS
      ======================================================== */}

      <style>{`
        @keyframes technologyColumnUp {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(calc(-50% - 0.5px));
          }
        }

        @keyframes technologyColumnDown {
          from {
            transform: translateY(calc(-50% - 0.5px));
          }

          to {
            transform: translateY(0);
          }
        }

        .tech-column-up {
          animation:
            technologyColumnUp
            var(--tech-duration)
            linear
            infinite;
          will-change: transform;
        }

        .tech-column-down {
          animation:
            technologyColumnDown
            var(--tech-duration)
            linear
            infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .tech-column-up,
          .tech-column-down {
            animation-play-state: paused;
          }
        }
      `}</style>

      {/* ========================================================
          SECTION
      ======================================================== */}

      <section
        ref={sectionRef}
        className="
          relative
          overflow-hidden
          bg-white
          px-5
          py-20

          sm:px-8
          sm:py-24

          lg:px-10
          lg:py-32
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-[1380px]
          "
        >
          {/* ====================================================
              MAIN TWO COLUMN LAYOUT
          ==================================================== */}

          <div
            className="
              grid
              items-center
              gap-14

              lg:grid-cols-[0.85fr_1.15fr]
              lg:gap-20

              xl:gap-28
            "
          >
            {/* ==================================================
                LEFT CONTENT
            ================================================== */}

            <div
              ref={contentRef}
              className="
                max-w-[560px]
                opacity-0
              "
            >
              {/* TITLE */}

              <h2
                className="
                  font-sans
                  text-3xl
                  font-normal
                  leading-snug
                  tracking-[-0.035em]
                  text-[#101827]
                  md:text-[2.8rem]
                  lg:text-6xl
                  lg:leading-[1.25]
                "
              >
                Technology built for real-world solutions.
              </h2>

              {/* DESCRIPTION */}

              <p
                className="
                  mt-7
                  max-w-[500px]
                  text-sm
                  leading-7
                  text-[#101827]
                  text-[16px]
                  sm:text-[15px]
                "
              >
                We combine modern AI, software and cloud
                technologies to build solutions that are reliable,
                scalable and ready for real-world use.
              </p>

              {/* CTA */}

              <a
                href="/contact"
                className="
                  group
                  mt-8
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  bg-[#11161a]
                  px-5
                  py-3
                  text-xs
                  font-medium
                  text-white
                  transition-all
                  duration-300

                  hover:-translate-y-0.5
                  hover:bg-[#273039]
                "
              >
                Explore our technology

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </a>
            </div>

            {/* ==================================================
                RIGHT TECHNOLOGY VISUAL
            ================================================== */}

            <div
              ref={panelRef}
              className="
                flex
                items-center
                justify-center
                opacity-0
              "
            >
              <div
                className="
                  relative
                  h-[430px]
                  w-full
                  max-w-[620px]
                  overflow-hidden
                  rounded-[28px]
                  bg-[#eef3f6]

                  sm:h-[480px]

                  lg:h-[540px]
                "
              >
                {/* =================================================
                    CENTER LIGHT
                ================================================= */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    z-10
                    bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.55)_30%,rgba(255,255,255,0)_70%)]
                  "
                />

                {/* =================================================
                    TOP FADE
                ================================================= */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    left-0
                    right-0
                    top-0
                    z-30
                    h-28
                    bg-gradient-to-b
                    from-[#eef3f6]
                    via-[#eef3f6]/80
                    to-transparent
                  "
                />

                {/* =================================================
                    BOTTOM FADE
                ================================================= */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    bottom-0
                    left-0
                    right-0
                    z-30
                    h-28
                    bg-gradient-to-t
                    from-[#eef3f6]
                    via-[#eef3f6]/80
                    to-transparent
                  "
                />

                {/* =================================================
                    MOVING LOGO COLUMNS
                ================================================= */}

                <div
                  className="
                    relative
                    z-20
                    grid
                    h-full
                    grid-cols-4
                    gap-3
                    px-4

                    sm:gap-5
                    sm:px-7

                    lg:gap-6
                    lg:px-9
                  "
                >
                  {/* 01 — UP */}

                  <MovingColumn
                    technologies={columns[0]}
                    direction="up"
                    duration={18}
                  />

                  {/* 02 — DOWN */}

                  <MovingColumn
                    technologies={columns[1]}
                    direction="down"
                    duration={21}
                  />

                  {/* 03 — UP */}

                  <MovingColumn
                    technologies={columns[2]}
                    direction="up"
                    duration={20}
                  />

                  {/* 04 — DOWN */}

                  <MovingColumn
                    technologies={columns[3]}
                    direction="down"
                    duration={23}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
