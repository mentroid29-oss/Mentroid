import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ArrowDown } from "lucide-react";
import type {
  ProjectCaseStudy,
  ProjectSection,
} from "@/data/projects/projects";
import StickyTableOfContents from "./StickyContent";

function SectionBody({ section }: { section: ProjectSection }) {
  return (
    <section id={section.id} className="scroll-mt-28  pt-9 sm:pt-11">
      <div className="flex items-start gap-4">
        <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl border border-[#dfe4df] bg-[#f3f5f1] font-sans text-[18px] text-[#52665a]">
          {String(section.index ?? "").padStart(2, "0")}
        </span>
        <h2
          className="max-w-3xl  font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-5xl
                lg:leading-[1.25]"
        >
          {section.title}
        </h2>
      </div>

      <div className="mt-5 space-y-4 pl-0 sm:pl-14">
        {section.paragraphs?.map((paragraph, index) => (
          <p
            key={index}
            className="whitespace-pre-line text-[15px] leading-[1.85] text-[#101827] sm:text-[18px]"
          >
            {paragraph}
          </p>
        ))}

        {section.subsections?.map((subsection) => (
          <div key={subsection.title} className="pt-2">
            <h3 className="mb-2 text-[17px] font-sans font-semibold tracking-[-0.02em] text-[#26342d] sm:text-[18px]">
              {subsection.title}
            </h3>
            <div className="space-y-2">
              {subsection.body.map((paragraph, index) => (
                <p
                  key={index}
                  className="whitespace-pre-line text-[15px] leading-[1.8] text-[#101827] sm:text-[18px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            {subsection.bullets && (
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {subsection.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[16px] leading-7 text-[#101827]"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-[#213228]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {section.bullets && (
          <ul className="grid gap-2 sm:grid-cols-2">
            {section.bullets.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[16px] leading-7 text-[#101827]"
              >
                <CheckCircle2
                  size={20}
                  className="mt-1 shrink-0 text-[#213228]"
                />
                {item}
              </li>
            ))}
          </ul>
        )}

        {section.steps && (
          <div className="mt-6 space-y-0">
            {section.steps.map((step, index) => (
              <div
                key={step.title}
                className="relative grid grid-cols-[36px_minmax(0,1fr)] gap-4 pb-7 last:pb-0"
              >
                {index !== section.steps!.length - 1 && (
                  <span
                    className="absolute left-[17px] top-9 h-[calc(100%-28px)] w-px bg-[#dce3dd]   border-l-2 border-transparent "
                    style={{
                      borderImage:
                        "linear-gradient(110deg, #079dad, #6366f1, #ec4899, #f59e0b, #079dad) 1",
                    }}
                  />
                )}
                <span className="relative z-10 grid size-9 place-items-center rounded-full border border-[#dce3dd] bg-white font-sans text-[14px] text-[#103820]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="pt-1">
                  <h3 className="text-[18px] font-semibold text-[#26342d]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[16px] leading-7 text-[#101827]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProjectDetails({
  project,
}: {
  project: ProjectCaseStudy;
}) {
  const contents = [
    { id: "tldr", title: "TLDR" },
    ...project.sections.map((section) => ({
      id: section.id,
      title: section.title,
    })),
    { id: "tech-stack", title: "Tech Stack & Ecosystem" },
    { id: "faqs", title: "FAQs" },
  ];

  return (
    <main className="min-h-screen bg-[#fbfbf8] text-[#18231e]">
      {/* Project heading */}
      <header className=" pb-10 pt-35 sm:pb-14 sm:pt-40">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1050px]">
            <h1
              className=" max-w-[1200px] 
              
                font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-6xl
                lg:leading-[1.25]"
            >
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-[#101827] sm:text-lg sm:leading-8">
              {project.description}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:pb-28">
        {/* Sticky table of contents */}

   

<StickyTableOfContents contents={contents} />

        <article className="min-w-0">
          {/* Mobile contents */}
          {/* <details className="mb-7 rounded-2xl border border-[#e3e7e1] bg-white p-4 lg:hidden">
            <nav className="mt-4 grid grid-cols-1 gap-2 border-t border-[#edf0eb] pt-3 sm:grid-cols-2" aria-label="Case study contents">
              {contents.map((item, index) => (
                <a key={item.id} href={`#${item.id}`} className="flex gap-2 py-1 text-[12px] text-[#68736c] hover:text-[#263d2e]">
                  <span className="font-mono text-[10px] text-[#9aa69c]">{String(index).padStart(2, "0")}</span>{item.title}
                </a>
              ))}
            </nav>
          </details> */}

          <section
            id="tldr"
            className="scroll-mt-24 rounded-[22px] border border-[#e4e8e2] bg-white p-6 shadow-[0_8px_30px_rgba(31,47,36,0.035)] sm:p-8"
          >
            <p className=" text-base leading-7  text-[#101827] sm:text-[20px] sm:leading-8">
              {project.tldr}
            </p>
          </section>

          {/* Main project visual. Add the project screenshot to public/assets/work/. */}
          <figure className="my-8 overflow-hidden rounded-[22px] border border-[#e5e8e3] bg-white p-2.5 shadow-[0_10px_35px_rgba(31,47,36,0.05)] sm:my-10 sm:p-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[15px] bg-[#e9eee8]">
              <Image
                src={project.coverImage}
                alt={project.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </figure>

          {project.sections.map((section, index) => (
            <SectionBody
              key={section.id}
              section={{ ...section, index: index + 1 }}
            />
          ))}

          {/* Technology stack */}
          <section id="tech-stack" className="scroll-mt-28 pt-9 sm:pt-11">
            <div className="flex items-start gap-4">
              <span className="mt-0.5  grid size-10 shrink-0 place-items-center rounded-xl border border-[#dfe4df] bg-[#f3f5f1] font-mono text-[12px] text-[#52665a]">
                {String(project.sections.length + 1).padStart(2, "0")}
              </span>
              <div>
                <h2
                  className=" font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-5xl
                lg:leading-[1.25]"
                >
                  Technology Stack & Ecosystem
                </h2>
                <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[#101827]">
                  The technologies documented for this project, grouped by their
                  role in the platform.
                </p>
              </div>
            </div>
            <div className="mt-7 grid gap-3 sm:pl-14 md:grid-cols-2">
              {project.techStack.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-[#e5e9e3] bg-white p-6"
                >
                  <h3 className="text-[14px] font-semibold text-[#101827]">
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[#e7ebe5] bg-[#c6dfca] px-3 py-1.5 text-[12px] text-[#101827]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section id="faqs" className="scroll-mt-28 pt-9 sm:pt-20">
            <div className="flex flex-col md:flex-row md:items-start md:gap-8 lg:gap-12 xl:gap-16">
              {/* LEFT — HEADING */}
              <div className="mb-9 w-full md:mb-0 md:w-[42%]">
                <h2 className="max-w-[500px] font-sans font-normal text-3xl leading-snug tracking-[-0.045em] text-[#101827] md:text-[2.8rem] lg:text-5xl lg:leading-[1.2]">
                  Frequently asked
                  <br className="hidden md:block" />
                  questions
                </h2>
              </div>

              {/* RIGHT — FAQ ACCORDION */}
              <div className="w-full md:w-[58%]">
                <div className="w-full">
                  {project.faqs.map((faq, index) => (
                    <details
                      key={faq.question}
                      className="group w-full"
                      open={index === 0}
                    >
                      {/* QUESTION — SUMMARY MUST BE DIRECT CHILD */}
                      <summary
                        className="
                flex cursor-pointer list-none
                items-center justify-between
                gap-5 text-left
                border-t-2 border-transparent
                bg-no-repeat pt-3
                pb-6 sm:pb-7 md:pb-8
                [&::-webkit-details-marker]:hidden
                [&::marker]:content-['']
              "
                        style={{
                          backgroundImage:
                            "linear-gradient(90deg, #FF765F 0%, #D66F9C 50%, #536FCE 100%)",
                          backgroundSize: "100% 2px",
                          backgroundPosition: "top",
                        }}
                      >
                        <h3
                          className="
                  max-w-[calc(100%-50px)]
                 text-[17px] font-normal font-sans text-[#101827]
                "
                        >
                          {faq.question}
                        </h3>

                        {/* ARROW */}
                        <span className="flex size-8 shrink-0 items-center justify-center">
                          <ArrowDown
                            size={20}
                            strokeWidth={1.5}
                            className="
                    text-[#202020]
                    transition-transform duration-500
                    ease-in-out
                    group-open:rotate-180
                  "
                          />
                        </span>
                      </summary>

                      {/* ANSWER */}
                      <div
                        className="
                grid grid-rows-[0fr]
                overflow-hidden
                transition-[grid-template-rows]
                duration-700
                ease-[cubic-bezier(0.16,1,0.3,1)]
                group-open:grid-rows-[1fr]
              "
                      >
                        <div className="min-h-0">
                          <div className="mb-7 w-full max-w-[calc(100%-50px)] sm:mb-8">
                            <p
                              className="
                       text-[16px] font-normal font-sans text-[#101827]
                   
                      leading-[1.7]
                      tracking-[-0.02em]
                      
                      sm:text-[17px]
                      lg:text-[18px]
                    "
                            >
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </article>
      </div>
      {/* Cta */}
      <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
        <div className="relative isolate flex rounded-2xl min-h-[300px] items-center justify-center overflow-hidden bg-[#163b31] px-5 py-16 text-center text-white sm:min-h-[360px] sm:py-20 lg:min-h-[660px]">
          {/* Background image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{
              backgroundImage: "url('/assets/cta/workscta.webp')",
            }}
          />

          {/* Subtle overlay for text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-black/30"
          />

          <div className="w-full max-w-4xl">
            <h2
              data-cta-content
              className="text-3xl font-normal leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl lg:text-[70px]"
            >
              Ready to put AI to work?
            </h2>

            <a
              href="/contact"
              className=" mt-7
    group relative isolate inline-flex min-h-11 w-full
    items-center justify-center gap-2 overflow-hidden rounded-[10px]
    p-[2px]
    transition-transform duration-300 ease-out
    hover:-translate-y-0.5
    active:translate-y-0
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[#29443b] focus-visible:ring-offset-2
    sm:w-auto sm:min-h-12 sm:gap-2.5
    md:px-0 lg:min-h-[52px] xl:px-0
  "
            >
              {/* White button surface */}
              <span
                className="
      relative isolate inline-flex min-h-10 w-full
      items-center justify-center gap-2 overflow-hidden rounded-[10px]
      bg-white px-5 py-3 text-xs font-medium text-black
      sm:min-h-11 sm:gap-2.5 sm:px-5 sm:text-sm
      md:px-6 lg:min-h-12 lg:px-7 xl:px-8
    "
              >
                {/* Sliding shine */}
                <span
                  aria-hidden="true"
                  className="
        pointer-events-none absolute inset-y-0 -left-1/2 z-0
        w-1/3 -skew-x-[20deg] bg-gradient-to-r
        from-transparent via-black/10 to-transparent
        transition-transform duration-700 ease-out
        group-hover:translate-x-[450%]
        motion-reduce:transition-none
      "
                />

                <span className="relative z-10">Start Your AI Project</span>

                <ArrowUpRight
                  size={16}
                  className="
        relative z-10 shrink-0 transition-transform duration-300
        group-hover:translate-x-0.5 group-hover:-translate-y-0.5
        sm:h-[17px] sm:w-[17px]
      "
                />
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
