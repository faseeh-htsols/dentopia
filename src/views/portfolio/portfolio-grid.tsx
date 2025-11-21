// app/components/MetroTabs.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Flip from "gsap/Flip";
import Wrapper from "@/components/wrapper";
import React from "react";
import Link from "next/link";

gsap.registerPlugin(Flip);

type Work = {
  id: number;
  title: string;
  img: string;
  image?: string;
  categories: Array<
    | "LOGO & BRAND DESIGN"
    | "PRINT MATERIAL"
    | "MERCHANDISING"
    | "SOCIAL MEDIA MANAGEMENT"
    | "WEBSITE DEVELOPMENT"
    | "PHOTOGRAPHY & VIDEOGRAPHY"
    | "SEARCH ENGINE OPTIMISATION"
  >;
  w?: number;
  h?: number;
  small?: boolean;
  href: string;
};

const WORKS: Work[] = [
  // {
  //   id: 1,
  //   title: "HEADPHONES",
  //   img: "/portfolio/1.jpg",
  //   categories: ["LOGO & BRAND DESIGN"],
  //   w: 2,
  //   h: 2,
  // },
  // {
  //   id: 2,
  //   title: "DOG CHOW",
  //   img: "/portfolio/2.jpg",
  //   categories: ["PHOTOGRAPHY & VIDEOGRAPHY", "WEBSITE DEVELOPMENT"],
  //   small: true,
  // },
  // {
  //   id: 3,
  //   title: "OPEN RUN",
  //   img: "/portfolio/3.jpg",
  //   categories: ["PRINT"],
  //   w: 2,
  //   small: true,
  // },
  // {
  //   id: 4,
  //   title: "AUDI RS",
  //   img: "/portfolio/4.jpg",
  //   categories: ["SOCIAL MEDIA"],
  //   h: 2,
  // },
  // {
  //   id: 5,
  //   title: "MEN FASHION",
  //   img: "/portfolio/5.jpg",
  //   categories: ["WEBSITE DEVELOPMENT"],
  // },
  // {
  //   id: 1,
  //   title: "VISIONAID",
  //   img: "/portfolio/6.jpg",
  //   categories: ["PRINT", "LOGO & BRAND DESIGN"],
  //   small: true,
  // },
  {
    id: 1,
    title: "Regent Dental",
    img: "/portfolio/dr-nadeem-social.png",
    // image: "/portfolio/regent-dental.png",
    categories: [
      "WEBSITE DEVELOPMENT",
      // "PRINT MATERIAL",
      "LOGO & BRAND DESIGN",
      "MERCHANDISING",
      "SOCIAL MEDIA MANAGEMENT",
      "SEARCH ENGINE OPTIMISATION",
      "PHOTOGRAPHY & VIDEOGRAPHY",
    ],
    small: true,
    href: "regent-dental",
  },
  {
    id: 2,
    title: "NUYU Dental",
    img: "/portfolio/nuyu-new.png",
    // image: "/portfolio/nuyu-main.png",
    categories: ["WEBSITE DEVELOPMENT", "SEARCH ENGINE OPTIMISATION"],
    href: "nuyu-dental",
  },
  {
    id: 3,
    title: "Smilefast",
    img: "/portfolio/smilefast-new.png",
    // image: "/portfolio/smilefast.png",
    categories: ["WEBSITE DEVELOPMENT", "SEARCH ENGINE OPTIMISATION"],
    href: "smilefast",
  },
  {
    id: 4,
    title: "Dr.Nadeem Sabir",
    img: "/portfolio/dr-nadeem-new.png",
    // image: "/portfolio/dr-nadeem.png",
    categories: ["WEBSITE DEVELOPMENT", "SEARCH ENGINE OPTIMISATION"],
    small: true,
    href: "dr-nadeem",
  },
  // {
  //   id: 5,
  //   title: "Imogen Johnson",
  //   img: "/portfolio/imogen-new.png",
  //   // image: "/portfolio/imogen-dental.png",
  //   categories: ["WEBSITE DEVELOPMENT", "LOGO & BRAND DESIGN"],
  //   small: true,
  //   href: "imogen Johnson",
  // },
  {
    id: 6,
    title: "Dentist by the green",
    img: "/portfolio/dentist-by-green.png",
    // image: "/portfolio/dbtg.png",
    categories: ["WEBSITE DEVELOPMENT", "SEARCH ENGINE OPTIMISATION"],
    href: "dbtg",
    small: true,
  },
  {
    id: 7,
    title: "Kington Dental",
    img: "/portfolio/kington.png",
    // image: "/portfolio/dbtg.png",
    categories: [
      "WEBSITE DEVELOPMENT",
      "SEARCH ENGINE OPTIMISATION",
      "MERCHANDISING",
      "SOCIAL MEDIA MANAGEMENT",
    ],
    href: "kington-dental",
  },
];

const TABS = [
  "All",
  "LOGO & BRAND DESIGN",
  "PRINT MATERIAL",
  "MERCHANDISING",
  "SOCIAL MEDIA MANAGEMENT",
  "WEBSITE DEVELOPMENT",
  "PHOTOGRAPHY & VIDEOGRAPHY",
  "SEARCH ENGINE OPTIMISATION",
] as const;
type Tab = (typeof TABS)[number];

const PortfolioGrid = () => {
  const [active, setActive] = useState<Tab>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  // 1) add this ref
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredIds = useMemo(() => {
    if (active === "All") return new Set(WORKS.map((w) => w.id));
    return new Set(
      WORKS.filter((w) => w.categories.includes(active)).map((w) => w.id)
    );
  }, [active]);

  useEffect(() => {
    const grid = gridRef.current;
    const holder = containerRef.current;
    if (!grid || !holder) return;

    // Measure BEFORE
    const prevH = grid.offsetHeight;

    // Capture current positions
    const state = Flip.getState(grid.querySelectorAll(".card"));

    // Apply filter (show/hide)
    grid.querySelectorAll<HTMLElement>(".card").forEach((el) => {
      const id = Number(el.dataset.id);
      el.classList.toggle("hidden", !filteredIds.has(id));
    });

    // Force reflow & measure AFTER
    // (reading offsetHeight forces layout so `nextH` is correct)
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    grid.offsetHeight;
    const nextH = grid.offsetHeight;

    // Lock container height (pixel) so Lenis has a stable doc height
    holder.style.height = `${prevH}px`;

    // Run the FLIP
    Flip.from(state, {
      duration: 0.7,
      ease: "power2.inOut",
      absolute: true,
      stagger: 0.05,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
        ),
      onLeave: (els) =>
        gsap.to(els, {
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power1.in",
        }),
      onComplete: () => {
        // release the lock
        holder.style.height = "";
        // nudge scroll systems
        // If you have a Lenis instance, call lenis.resize()
        // fallback:
        requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
      },
    });

    // Animate container height to the new value in sync
    gsap.to(holder, {
      height: nextH,
      duration: 0.7,
      ease: "power2.inOut",
      // to avoid a jump if something else repaints
      overwrite: true,
    });
  }, [active, filteredIds]);
  // Place this in the component (besides your Flip useEffect)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    // Only run on precise pointers (skip touch)
    const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
    if (!precise) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".card"));
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const caption = card.querySelector<HTMLElement>(".caption");
      if (!caption) return;

      // Smooth x/y setters
      const setX = gsap.quickTo(caption, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      const setY = gsap.quickTo(caption, "y", {
        duration: 0.35,
        ease: "power3.out",
      });

      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;

        // Normalize to [-1, 1]
        const nx = (cx / rect.width - 0.5) * 2;
        const ny = (cy / rect.height - 0.5) * 2;

        // Movement range (px) — scales a bit with card size, clamped
        const max = Math.max(
          16,
          Math.min(48, Math.min(rect.width, rect.height) * 0.08)
        );

        setX(nx * max);
        setY(ny * max);
      };

      const onLeave = () => {
        gsap.to(caption, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
      };

      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);

      cleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [active]); // rebind when the visible set changes

  return (
    <div className="bg-assistant text-white">
      <Wrapper>
        {/* Heading block */}
        <div className=" pt-10 lg:pt-16">
          <h2 className="text-[40px] text-tertiary md:text-[56px] leading-none tracking-[0.08em] font-semibold uppercase lg:text-left text-center">
            WORK WE’VE PROUDLY DELIVERED
          </h2>

          {/* Divider */}
          <div className="mt-6 h-px w-full bg-white/10" />

          {/* Tabs row (slash-separated) */}
          <div className="flex flex-wrap lg:justify-start justify-center items-center gap-3 md:gap-5 py-6">
            {TABS.map((t, i) => {
              const isActive = active === t;
              return (
                <div key={t} className="flex items-center">
                  <button
                    onClick={() => setActive(t)}
                    className={[
                      "uppercase text-[14px] tracking-[0.2em] transition-colors",
                      "focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40",
                      isActive
                        ? "text-white font-bold"
                        : "text-secondary/65 hover:text-secondary",
                    ].join(" ")}
                    aria-pressed={isActive}
                  >
                    {t}
                  </button>
                  {i < TABS.length - 1 && (
                    <span className="md:mx-[5px] text-white select-none">
                      /
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <section className="pb-20">
          <div ref={containerRef}>
            <div
              ref={gridRef}
              className="relative flex flex-col lg:flex-row flex-wrap"
            >
              {WORKS.map((w, i) => {
                const colSpan = w.w ? `col-span-${Math.min(w.w, 4)}` : "";
                const rowSpan = w.h ? `row-span-${Math.min(w.h, 4)}` : "";
                return (
                  <article
                    key={w.id}
                    data-id={w.id}
                    className={[
                      "card relative min-h-[550px] lg:w-[calc(50%-30px)] mx-[15px]  rounded-[14px]",
                      "flex items-center",
                      "group",
                      colSpan,
                      rowSpan,
                    ].join(" ")}
                  >
                    {/* image */}
                    <div
                      className={`relative w-full ${
                        w.small ? "h-[400px]" : "h-[450px] lg:h-full"
                      }`}
                    >
                      <Link
                        href={`/portfolio/${w.href}`}
                        className={`block relative w-full h-full  overflow-hidden ${
                          i % 2 === 0 ? "pr-[55px]" : "pl-[55px]"
                        }`}
                      >
                        <div className="relative w-full h-full">
                          <img
                            src={w.img}
                            alt={w.title}
                            className={`absolute inset-0 h-full w-full z-10 object-cover`}
                            loading="lazy"
                          />
                          {w.image && (
                            <img
                              src={w.image}
                              alt={w.title}
                              className={`absolute top-0 left-1/2 -translate-x-1/2 h-full w-[90%] z-10 object-contain`}
                            />
                          )}
                        </div>
                      </Link>
                      <div
                        className={`absolute caption  z-10 ${
                          i % 2 === 0
                            ? "right-0 top-[50px]"
                            : "left-0 bottom-[50px]"
                        } pointer-events-none`}
                      >
                        <div
                          className={`flex flex-col ${
                            i % 2 === 0 ? "items-end" : "items-start"
                          }`}
                        >
                          {w.categories.map((c) => (
                            <p
                              key={c}
                              className="p-2.5 bg-primary text-white relative text-sm inline-block"
                            >
                              {c}
                            </p>
                          ))}
                        </div>
                        <h3 className="ml-[5px] py-2.5 text-primary mt-[1px] uppercase  px-[15px] bg-tertiary text-[30px] tracking-[2px] ">
                          {w.title}
                        </h3>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </Wrapper>
    </div>
  );
};

export default PortfolioGrid;
