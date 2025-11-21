"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Wrapper from "@/components/wrapper";
import Image from "next/image";
import gsap from "gsap";
import Flip from "gsap/Flip";
import FooterBtn from "@/components/footer-btn";

gsap.registerPlugin(Flip);

type Category =
  | "Consultancy"
  | "Photography & Videography"
  | "Website Development"
  | "Social Media Marketing"
  | "Print Marketing"
  | "Logo & Brand Design"
  | "Merchandising"
  | "Search Engine Optimisation";

type Project = {
  id: number;
  title: string;
  category: Category;
  heading: string;
  para: string;
  img: string;
  link: string;
};

const PROJECTS: Project[] = [
  // {
  //   id: 1,
  //   title: "HEADPHONES",
  //   category: "Consultancy",
  //   heading: "Consultancy",
  //   para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  //   img: "/portfolio/1.jpg",
  // },
  {
    id: 7,
    title: "Imogen Johnson",
    category: "Logo & Brand Design",
    heading: "Logo & Brand Design",
    para: "Your brand is more than a logo — it’s the first impression patients will remember. We craft distinctive, modern, and memorable brand identities that communicate professionalism, warmth, and clinical excellence. Every detail is designed to reflect your practice’s personality and values.",
    img: "/logo-brand-img.png",
    link: "/services/logo-brand-design",
  },
  {
    id: 5,
    title: "REGENT DENTAL",
    category: "Print Marketing",
    heading: "Print Marketing",
    para: "From brochures and referral pads to posters and patient packs, we design premium print materials that elevate your brand offline. Our print solutions support patient communication, increase treatment acceptance, and help you maintain a professional, cohesive presence throughout your practice.",
    img: "/print-marketing-work2.png",
    link: "/services/print-marketing",
  },
  {
    id: 8,
    title: "Regent Dental",
    category: "Merchandising",
    heading: "Merchandising",
    para: "We create branded merchandise that adds value to your patient experience while strengthening your identity. From bags and tumblers to aligner cases and stationery, every item is designed to look premium, feel memorable, and reinforce your brand long after patients leave the practice.",
    img: "/merchandising.png",
    link: "/services/merchandising",
  },
  {
    id: 3,
    title: "Smilefast",
    category: "Website Development",
    heading: "Website Development",
    para: "We design and build high-performing dental websites that blend stunning visuals with seamless functionality. Every site is crafted to convert visitors into booked appointments through clear messaging, strong calls to action, and an easy, patient-friendly experience. Your website becomes the strongest asset in your digital presence.",
    img: "/website-development.png",
    link: "/services/website-development",
  },
  {
    id: 8,
    title: "Nuyu Dental",
    category: "Search Engine Optimisation",
    heading: "Search Engine Optimisation",
    para: "Our SEO strategies help your practice appear where it matters most — at the top of local search results. Through technical optimisation, content strategy, and ongoing performance tracking, we drive long-term patient growth and ensure your practice is found by the people actively searching for your treatments.",
    img: "/seo-mock-up.webp",
    link: "/services/seo",
  },
  {
    id: 4,
    title: "Regent Dental",
    category: "Social Media Marketing",
    heading: "Social Media Marketing",
    para: "We create social media content and campaigns that build trust, showcase your expertise, and strengthen your brand identity. From daily posting to full-scale strategy, we help you engage your community, grow your audience, and convert followers into loyal patients.",
    img: "/social-media-marketing.png",
    link: "/services/social-media-marketing",
  },
  {
    id: 2,
    title: "Dr Sean",
    category: "Photography & Videography",
    heading: "Photography & Videography",
    para: "High-quality visuals are essential in modern dentistry. Our photography and videography services capture the heart of your practice — your team, your clinic, your treatments, and your patient stories. We create content that builds trust, showcases your results, and elevates your online presence.",
    img: "/photography-videography.png",
    link: "/services/photography-and-videography",
  },

  {
    id: 6,
    title: "CONSULTANCY",
    category: "Consultancy",
    heading: "Consultancy",
    para: "With real industry experience behind us, we offer tailored consultancy to help practices improve operations, patient experience, marketing strategy, and long-term growth. Whether you're launching a new practice or scaling an established one, we provide expert guidance to support your vision and goals.",
    img: "/consultancy2.png",
    link: "/services/consultancy",
  },
];
const TABS = [
  "All",
  "Logo & Brand Design",
  "Print Marketing",
  "Merchandising",
  "Website Development",
  "Search Engine Optimisation",
  "Social Media Marketing",
  "Photography & Videography",
  "Consultancy",
] as const;
type Tab = (typeof TABS)[number];

const ProfessionalExperienceGrid = () => {
  const [active, setActive] = useState<Tab>("All");
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredIds = useMemo(() => {
    if (active === "All") return new Set(PROJECTS.map((p) => p.id));
    return new Set(
      PROJECTS.filter((p) => p.category === active).map((p) => p.id)
    );
  }, [active]);

  // Map each project's id to its index among VISIBLE items for the active tab.
  // This ensures staircase offsets are based on current visual order, not
  // the original array index.
  const visibleIndexById = useMemo(() => {
    const list =
      active === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === active);
    const map = new Map<number, number>();
    list.forEach((p, idx) => map.set(p.id, idx));
    return map;
  }, [active]);

  useEffect(() => {
    // Set up hover animations for each project
    projectRefs.current.forEach((ref) => {
      if (ref) {
        const imageElement = ref.querySelector(".project-image");
        const categoryElement = ref.querySelector(".category-text");

        if (imageElement && categoryElement) {
          // Create hover animation for image
          const imageAnimation = gsap.to(imageElement, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
            paused: true,
          });

          // Create hover animation for category
          const categoryAnimation = gsap.fromTo(
            categoryElement,
            { opacity: 0, y: -20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.3,
              ease: "power2.out",
              paused: true,
            }
          );

          ref.addEventListener("mouseenter", () => {
            imageAnimation.play();
            categoryAnimation.play();
          });

          ref.addEventListener("mouseleave", () => {
            imageAnimation.reverse();
            categoryAnimation.reverse();
          });
        }
      }
    });
  }, []);

  // Animate filter with GSAP Flip to mimic portfolio-grid
  useEffect(() => {
    const grid = gridRef.current;
    const holder = containerRef.current;
    if (!grid || !holder) return;

    const prevH = grid.offsetHeight;
    const state = Flip.getState(grid.querySelectorAll(".card"));

    grid.querySelectorAll<HTMLElement>(".card").forEach((el) => {
      const id = Number(el.dataset.id);
      el.classList.toggle("hidden", !filteredIds.has(id));
    });

    // force reflow, then measure next
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    grid.offsetHeight;
    const nextH = grid.offsetHeight;

    holder.style.height = `${prevH}px`;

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
        holder.style.height = "";
        requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
      },
    });

    gsap.to(holder, {
      height: nextH,
      duration: 0.7,
      ease: "power2.inOut",
      overwrite: true,
    });
  }, [active, filteredIds]);

  return (
    <div className="py-[80px] bg-assistant">
      <Wrapper>
        <div className="pt-16">
          <h2 className="text-[40px] md:text-[56px] text-tertiary leading-none tracking-[0.08em] font-semibold uppercase lg:text-left text-center">
            OUR SERVICES
          </h2>

          {/* Divider */}
          <div className="mt-6 h-px w-full bg-white/10 mb-5" />

          {/* Tabs row (slash-separated) */}
          {/* <div className="flex flex-wrap items-center gap-3 md:gap-5 py-6">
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
                        ? "text-white"
                        : "text-zinc-400 hover:text-white",
                    ].join(" ")}
                    aria-pressed={isActive}
                  >
                    {t}
                  </button>
                  {i < TABS.length - 1 && (
                    <span className="md:mx-[5px] text-zinc-600 select-none">
                      /
                    </span>
                  )}
                </div>
              );
            })}
          </div> */}
        </div>
        {/* Staircase layout for projects with FLIP filtering */}
        <div ref={containerRef}>
          <div ref={gridRef} className="grid grid-cols-1 gap-x-6 gap-y-2">
            {PROJECTS.map((project, i) => {
              // Determine column index based on position among VISIBLE items
              // const vIdx = visibleIndexById.get(project.id);
              // const columnIndex = vIdx !== undefined ? vIdx % 3 : 0; // 0 = first col, 1 = second, 2 = third

              // // Staggered offsets only for desktop (md+). On mobile, keep mt-0 for all.
              // const desktopMtClass =
              //   columnIndex === 1
              //     ? "md:mt-[30px]"
              //     : columnIndex === 2
              //     ? "md:mt-[60px]"
              //     : "md:mt-0";

              return (
                <div
                  key={project.heading}
                  data-id={project.id}
                  ref={(el) => {
                    projectRefs.current[i] = el;
                  }}
                  className={`card relative overflow-hidden cursor-pointer mt-0 flex flex-col ${
                    i % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  <div className="lg:w-[40%] shrink-0 overflow-hidden relative  min-h-[500px]">
                    <div className="project-image bg-tertiary transition-transform duration-300 ease-out h-full">
                      <Image
                        src={project.img}
                        alt={project.title}
                        width={700}
                        height={700}
                        className="w-full h-full object-contain"
                        quality={100}
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 p-6 text-white">
                      <div className="category-text text-sm mb-2 opacity-0">
                        {project.category}
                      </div>
                      <h3 className="text-2xl font-bold uppercase">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <div
                    className={`bg-secondary self-center lg:w-[calc(60%+40px)] ${
                      i % 2 === 0 ? "lg:-mr-[40px]" : "lg:-ml-[40px]"
                    } relative p-4 `}
                  >
                    <h3 className="text-2xl text-primary mb-4">
                      {project.heading}
                    </h3>
                    <p>{project.para}</p>
                    <div className="mt-2">
                      <FooterBtn gap hoverColor="tertiary" href={project.link}>
                        Learn More
                      </FooterBtn>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default ProfessionalExperienceGrid;
