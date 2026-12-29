
"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------
// Types
// ---------------------------------------------

type Testimonial = {
  name: string;
  role: string;
  company?: string;
  quote: string;
  image: string;
  videoUrl?: string;
  companyInitials: string;
};

// ---------------------------------------------
// Testimonials Data
// ---------------------------------------------

const testimonials: Testimonial[] = [
  {
    name: "Jitendra Roy",
    role: "Property Dealer",
    company: "Real-Estate",
    companyInitials: "C1",
    quote:
      "Mentoroid understood our needs, delivered a great website, and continues to support us whenever needed.",
    image:
      "/assets/clients/jitendra-rai.webp",

    videoUrl:
      "https://youtube.com/shorts/lRRveQ1yXPQ?si=TlOwbhpg6o2_yWlh",
  },

  {
    name: "Dr. S.k Tripathi",
    role: "President",
    company: "Political Party",
    companyInitials: "C2",
    quote:
      "The team understood our vision and transformed our requirements into a website with dedication and clarity.",
    image:
      "/assets/clients/sk-tripathi.webp",

    videoUrl:
      "https://youtube.com/shorts/NZ5GwVX-XQk?si=eD8BLHfURFKEQhFI",
  },

  {
    name: "Dharmendra Chaudhary",
    role: "Business Owner",
    company: "Madhav Prem",
    companyInitials: "C3",
    quote:
      "Working with Mentoroid was a great experience. They brought our business online beautifully, and I'm totally satisfied with the final results.",
    image:
      "/assets/clients/dharmendra-chaudhary.webp",

    // Add videoUrl only when an actual video is available.
  },
];

const AUTOPLAY_DELAY = 7000;

// ---------------------------------------------
// YouTube / Vimeo Embed URL
// ---------------------------------------------

function getEmbedUrl(url?: string): string | null {
  if (!url?.trim()) return null;

  try {
    const parsed = new URL(url.trim());

    const hostname = parsed.hostname.toLowerCase();

    // YouTube
    const isYouTube =
      hostname === "youtube.com" ||
      hostname === "www.youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com" ||
      hostname === "www.youtube-nocookie.com";

    if (isYouTube) {
      let videoId = "";

      // YouTube Shorts
      if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      }

      // YouTube Embed
      else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      }

      // Regular YouTube URL
      else {
        videoId = parsed.searchParams.get("v") || "";
      }

      if (videoId) {
        return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      }

      return null;
    }

    // Short YouTube URL
    if (hostname === "youtu.be") {
      const videoId = parsed.pathname
        .split("/")
        .filter(Boolean)[0];

      if (videoId) {
        return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      }

      return null;
    }

    // Vimeo
    if (
      hostname === "vimeo.com" ||
      hostname === "www.vimeo.com"
    ) {
      const videoId = parsed.pathname
        .split("/")
        .filter(Boolean)
        .pop();

      if (videoId && /^\d+$/.test(videoId)) {
        return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
      }

      return null;
    }

    return null;
  } catch {
    return null;
  }
}

// ---------------------------------------------
// Client Stories Component
// ---------------------------------------------

export default function ClientStories() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);

  const story = testimonials[active];

  const embedUrl = getEmbedUrl(story.videoUrl);

  // -------------------------------------------
  // Navigation
  // -------------------------------------------

  const goTo = useCallback((direction: number) => {
    setActive((current) => {
      return (
        current + direction + testimonials.length
      ) % testimonials.length;
    });

    setVideoOpen(false);
  }, []);

  // -------------------------------------------
  // Autoplay
  // -------------------------------------------

  useEffect(() => {
    if (paused || videoOpen) return;

    const timer = window.setTimeout(() => {
      setActive((current) => {
        return (current + 1) % testimonials.length;
      });
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [active, paused, videoOpen]);

  // -------------------------------------------
  // GSAP Animations
  // -------------------------------------------

  useLayoutEffect(() => {
    const image = imageRef.current;
    const content = contentRef.current;
    const progress = progressRef.current;

    if (!image || !content) return;

    const context = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        image,
        {
          opacity: 0.45,
          scale: 1.035,
          y: 8,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          overwrite: true,
        }
      );

      // Content animation
      gsap.fromTo(
        content.children,
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.075,
          ease: "power2.out",
          clearProps: "transform",
          overwrite: true,
        }
      );

      // Progress animation
      if (progress && !paused && !videoOpen) {
        gsap.fromTo(
          progress,
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: AUTOPLAY_DELAY / 1000,
            ease: "none",
          }
        );
      }
    }, sectionRef);

    return () => context.revert();
  }, [active, paused, videoOpen]);

  // -------------------------------------------
  // Scroll Reveal
  // -------------------------------------------

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 85%",
      once: true,

      onEnter: () => {
        gsap.fromTo(
          section.querySelectorAll("[data-reveal]"),
          {
            opacity: 0,
            y: 24,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          }
        );
      },
    });

    return () => trigger.kill();
  }, []);

  // -------------------------------------------
  // Video Modal Controls
  // -------------------------------------------

  useEffect(() => {
    if (!videoOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", onKeyDown);
    };
  }, [videoOpen]);

  const handleWatchStory = () => {
    if (!embedUrl) return;

    setPaused(true);
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setVideoOpen(false);
  };

  // -------------------------------------------
  // Render
  // -------------------------------------------

  return (
    <>
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-white py-20 text-[#17191f] sm:py-24 lg:py-32"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          if (!videoOpen) setPaused(false);
        }}
        aria-label="Client stories"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">

          {/* Section Heading */}

          <div
            data-reveal
            className="mb-14 text-center sm:mb-20 lg:mb-24"
          >
            <h2
              className="mx-auto max-w-5xl font-sans
                text-3xl
                font-normal
                leading-snug
                tracking-[-0.035em]
                text-black
                md:text-[2.8rem]
                lg:text-7xl
                lg:leading-[1.25]"
            >
              Hear Out From Our Clients
            </h2>
          </div>

          {/* Testimonial Layout */}

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[588px_minmax(0,1fr)] lg:gap-20 xl:gap-24">

            {/* Client Image */}

            <div
              data-reveal
              className="relative mx-auto aspect-[4/4.15] w-full max-w-[588px] overflow-hidden rounded-[5px] bg-blue-100"
            >
              <img
                ref={imageRef}
                key={story.image}
                src={story.image}
                alt={`Portrait of ${story.name}`}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.opacity = "0";
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
            </div>

            {/* Testimonial Content */}

            <div
              ref={contentRef}
              className="flex min-w-0 flex-col justify-between py-2 sm:py-5 lg:py-8"
            >
              <div>

                {/* Quote */}

                <blockquote
                  key={`quote-${active}`}
                  className="text-[26px] font-medium leading-[1.35] tracking-[-0.035em] text-[#17191f] sm:text-3xl lg:text-[clamp(28px,3vw,43px)]"
                >
                  “{story.quote}”
                </blockquote>

                {/* Client Details */}

                <div className="mt-8 border-t border-slate-200 pt-5">
                  <p className="text-sm font-semibold text-[#17191f]">
                    {story.name}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {story.role}
                    {story.company ? `, ${story.company}` : ""}
                  </p>
                </div>

                {/* Watch Story - Only When Valid Video URL Exists */}

                {embedUrl && (
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={handleWatchStory}
                      className="group inline-flex min-h-11 items-center gap-3 border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-200 hover:border-[#29443b] hover:bg-[#29443b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      aria-label={`Watch ${story.name}'s story`}
                    >
                      <Play
                        size={15}
                        fill="currentColor"
                      />

                      Watch story

                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                )}

              </div>

              {/* Progress and Navigation */}

              <div className="mt-12 sm:mt-16">

                {/* Progress Indicators */}

                <div className="mb-7 grid grid-cols-3 gap-3">
                  {testimonials.map((item, index) => (
                    <button
                      type="button"
                      key={item.companyInitials}
                      onClick={() => {
                        setActive(index);
                        setVideoOpen(false);
                      }}
                      className="group min-w-0 text-left"
                      aria-label={`Show story ${index + 1}: ${item.name}`}
                      aria-current={
                        active === index ? "true" : undefined
                      }
                    >
                      <span className="relative mb-3 block h-[3px] overflow-hidden bg-slate-200">

                        {active === index && (
                          <span
                            ref={progressRef}
                            key={`progress-${active}`}
                            className="absolute inset-0 block origin-left bg-[#29443b]"
                          />
                        )}

                        {active !== index && index < active && (
                          <span className="absolute inset-0 bg-[#29443b]" />
                        )}

                      </span>
                    </button>
                  ))}
                </div>

                {/* Previous / Next Buttons */}

                <div className="flex items-center justify-between pt-5">
                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={() => goTo(-1)}
                      className="flex h-11 w-11 items-center justify-center border border-slate-200 text-slate-900 transition-colors hover:border-[#29443b] hover:bg-[#29443b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      aria-label="Previous testimonial"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => goTo(1)}
                      className="flex h-11 w-11 items-center justify-center border border-slate-200 text-slate-900 transition-colors hover:border-[#29443b] hover:bg-[#29443b] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      aria-label="Next testimonial"
                    >
                      <ArrowRight size={18} />
                    </button>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------- */}
      {/* Video Modal */}
      {/* --------------------------------------- */}

      {videoOpen && embedUrl && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${story.name}'s client story video`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeVideo();
            }
          }}
        >
          {/* Close Button */}

          <button
            type="button"
            onClick={closeVideo}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-slate-950 sm:right-8 sm:top-8"
            aria-label="Close video"
          >
            <X size={21} />
          </button>

          {/* Video Content */}

          <div className="w-full max-w-5xl">

            <div className="mb-4 text-sm text-white/70">
              {story.name} — {story.company}
            </div>

            <div className="relative aspect-video overflow-hidden bg-black">
              <iframe
                key={embedUrl}
                src={embedUrl}
                title={`${story.name} client story`}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

          </div>
        </div>
      )}
    </>
  );
}
