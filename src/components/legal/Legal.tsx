
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  FileText,
  LockKeyhole,
  Mail,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import type { LegalPageData } from "@/data/legal/legal";

const legalNavigation = [
  {
    label: "Privacy",
    href: "/privacy",
    key: "privacy",
    icon: LockKeyhole,
  },
  {
    label: "Terms",
    href: "/terms",
    key: "terms",
    icon: FileText,
  },
  {
    label: "Security",
    href: "/security",
    key: "security",
    icon: ShieldCheck,
  },
];

export default function Legal({
  page,
  activePage,
}: {
  page: LegalPageData;
  activePage: string;
}) {
  const [activeSection, setActiveSection] = useState(
    page.sections[0]?.id ?? ""
  );

  // Active section tracking
  useEffect(() => {
    const sections = page.sections
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.35;
      let currentSection = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = section;
        } else {
          break;
        }
      }

      setActiveSection(currentSection.id);
    };

    const observer = new IntersectionObserver(
      () => updateActiveSection(),
      {
        root: null,
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      observer.disconnect();

      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [page.sections]);

  const ActiveIcon =
    legalNavigation.find((item) => item.key === activePage)?.icon ??
    FileText;

  return (
    <main className="min-h-screen bg-[#fbfcfe] text-[#142033]">
      {/* HERO */}

      <section className="relative overflow-hidden border-b border-[#e7ebf1] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, #edf1f6 1px, transparent 1px), linear-gradient(to bottom, #edf1f6 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-12 lg:pb-10">
          <div className="max-w-4xl">
            <div className="mb-7 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#64748b]">
              <Link
                href="/"
                className="transition-colors hover:text-[#2456a6]"
              >
                Home
              </Link>

              <ChevronRight size={13} />

              <span className="text-[#273b2e]">Legal</span>
            </div>

            <h1 className="max-w-4xl font-sans text-4xl font-normal leading-[1.08] tracking-[-0.055em] text-[#101827] sm:text-5xl md:text-6xl lg:text-[76px]">
              {page.title}
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-[#101827]">
              <span className="flex items-center gap-2">
                {/* <span className="size-1.5 rounded-full bg-[#315c9c]" /> */}
                Last updated: {page.updated}
              </span>

              {/* <span>Mentroid · Sehore, India</span> */}
            </div>
          </div>
        </div>
      </section>

      {/* POLICY SWITCHER */}

      {/* 
      <section className="border-b border-[#e8edf3] bg-white">
        <div className="mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-5 py-4 sm:px-8 lg:px-12">
          {legalNavigation.map((item) => {
            const Icon = item.icon;
            const selected = activePage === item.key;

            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={selected ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm transition-all duration-200 ${
                  selected
                    ? "bg-[#142d50] font-semibold text-white"
                    : "border border-[#e4eaf1] bg-white text-[#64748b] hover:border-[#a9bfdc] hover:text-[#142d50]"
                }`}
              >
                <Icon size={15} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </section>
      */}

      {/* CONTENT */}

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[245px_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:py-24">
        {/* DESKTOP TABLE OF CONTENTS */}

        <aside className="hidden lg:block lg:-ml-8 xl:-ml-12">
          <div className="sticky top-40">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#273b2e]">
              On this page
            </p>

            <nav
              aria-label="Page contents"
              className="max-h-[calc(100vh-160px)] overflow-y-auto border-l-2 border-transparent"
              style={{
                borderImage:
                  "linear-gradient(110deg, #079dad, #6366f1, #ec4899, #f59e0b, #079dad) 1",
              }}
            >
              {page.sections.map((section, index) => {
                const isActive = activeSection === section.id;

                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    aria-current={
                      isActive ? "location" : undefined
                    }
                    onClick={() => setActiveSection(section.id)}
                    className={`group -ml-px flex items-start gap-3 border-l-2 py-2 pl-4 transition-all duration-300 ease-out ${
                      isActive
                        ? "border-[#263d2e] text-[#172f25]"
                        : "border-transparent text-[#758078] hover:border-[#728a78] hover:text-[#273b2e]"
                    }`}
                  >
                    <span
                      className={`pt-0.5 font-sans text-[14px] transition-all duration-300 ${
                        isActive
                          ? "font-bold text-[#172f25]"
                          : "font-normal text-[#101827]"
                      }`}
                    >
                      {String(index).padStart(2, "0")}
                    </span>

                    <span
                      className={`font-sans text-[14px] leading-5 transition-all duration-300 ${
                        isActive
                          ? "font-bold text-[#172f25]"
                          : "font-normal text-[#101827]"
                      }`}
                    >
                      {section.title}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* POLICY BODY */}

        <article className="min-w-0">
          {/* MOBILE CONTENTS */}
{/* 
          <div className="mb-10 lg:hidden">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94a3b8]">
              Jump to section
            </p>

            <div className="flex flex-wrap gap-2">
              {page.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="rounded-full border border-[#e2e8f0] bg-white px-3 py-2 text-xs text-[#526174] transition-colors hover:border-[#315c9c] hover:text-[#315c9c]"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </div> */}

          {/* POLICY SECTIONS */}

          <div className="divide-y divide-[#e8edf3]">
            {page.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 py-9 first:pt-0 sm:py-12"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#dce6f2] bg-white font-sans text-[14px] font-medium text-[#103820]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2  className=" font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-[#101827]

                md:text-[2.8rem]

                lg:text-5xl
                lg:leading-[1.25]">
                      {section.title}
                    </h2>

                    {section.paragraphs && (
                      <div className="mt-5 space-y-4">
                        {section.paragraphs.map((paragraph, i) => (
                          <p
                            key={i}
                            className=" max-w-3xl text-[16px] leading-7 text-[#101827]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}

                    {section.bullets && (
                      <ul className="mt-5 space-y-4">
                        {section.bullets.map((bullet, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-[15px] leading-[1.85] text-[#101827] sm:text-[16px]"
                          >
                            <CheckCircle2
                  size={20}
                  className="mt-1 shrink-0 text-[#213228]"
                />

                            <span className="max-w-3xl">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* CONTACT PANEL */}

          {/* <div className="mt-10 overflow-hidden rounded-2xl border border-[#dfe7f0] bg-white p-6 sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-lg">
                <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-[#f0f5fc] text-[#315c9c]">
                  <Mail size={18} />
                </div>

                <h3 className="text-xl font-medium tracking-[-0.03em] text-[#142033]">
                  Have a question?
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#64748b]">
                  If you have any questions about this page, get in
                  touch with the Mentroid team.
                </p>
              </div>

              <a
                href={`mailto:${page.email}`}
                className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#142d50] px-5 text-sm font-medium text-white transition-colors hover:bg-[#244b7d]"
              >
                Contact us

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div> */}
        </article>
      </section>
  <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
        <div className="relative isolate flex rounded-2xl min-h-[300px] items-center justify-center overflow-hidden bg-[#163b31] px-5 py-16 text-center text-white sm:min-h-[360px] sm:py-20 lg:min-h-[660px]">
          {/* Background image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-contain bg-center"
            style={{
              backgroundImage: "url('/assets/cta/legalcta.webp')",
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
              Have a question?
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

                <span className="relative z-10">Let's connect</span>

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
