
"use client";

import { useEffect, useState } from "react";

type ContentItem = {
  id: string;
  title: string;
};

type StickyTableOfContentsProps = {
  contents: ContentItem[];
};

export default function StickyTableOfContents({
  contents,
}: StickyTableOfContentsProps) {
  const [activeId, setActiveId] = useState(
    contents[0]?.id ?? ""
  );

  useEffect(() => {
    const sections = contents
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

      setActiveId(currentSection.id);
    };

    const observer = new IntersectionObserver(
      () => {
        updateActiveSection();
      },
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
  }, [contents]);

  return (
    <aside className="hidden lg:block lg:-ml-8 xl:-ml-12">
      <div className="sticky top-40">
        <nav
          aria-label="Case study contents"
          className="max-h-[calc(100vh-160px)] overflow-y-auto border-l-2 border-transparent"
          style={{
            borderImage:
              "linear-gradient(110deg, #079dad, #6366f1, #ec4899, #f59e0b, #079dad) 1",
          }}
        >
          {contents.map((item, index) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={`
                  group -ml-px flex items-start gap-3
                  border-l-2 py-2 pl-4
                  transition-all duration-300 ease-out
                  ${
                    isActive
                      ? "border-[#263d2e] text-[#172f25]"
                      : "border-transparent text-[#758078] hover:border-[#728a78] hover:text-[#273b2e]"
                  }
                `}
              >
                <span
                  className={`
                    pt-0.5 font-sans text-[14px]
                    transition-all duration-300
                    ${
                      isActive
                        ? "font-bold text-[#172f25]"
                        : "font-normal text-[#101827]"
                    }
                  `}
                >
                  {String(index).padStart(2, "0")}
                </span>

                <span
                  className={`
                    font-sans text-[14px] leading-5
                    transition-all duration-300
                    ${
                      isActive
                        ? "font-bold text-[#172f25]"
                        : "font-normal text-[#758078]"
                    }
                  `}
                >
                  {item.title}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
