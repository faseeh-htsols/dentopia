"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Replaces the old "Next Project" section with a full-bleed
// hero banner that links to /single-project, matching the
// referenced template (Creative | Photography → VISIONAID).
const NextProject = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        imgRef.current,
        { y: "-10%" },
        {
          y: "10%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
      // Assistant wave at the top (like footer)
      const path = pathRef.current;
      if (path) {
        const startVals = { c1: 16, c2: 75, c3: 10 };
        const endVals = { c1: 0, c2: 55, c3: 0 };
        gsap.to(startVals, {
          c1: endVals.c1,
          c2: endVals.c2,
          c3: endVals.c3,
          ease: "none",
          scrollTrigger: {
            trigger: path,
            start: "top 95%",
            end: "top 60%",
            scrub: 2,
          },
          onUpdate: () => {
            const d = `M 0 0 C 40 ${startVals.c1} ${startVals.c2} ${startVals.c3} 100 0 L 0 0 Z`;
            path.setAttribute("d", d);
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    
    <Link href="/single-project" className="block" aria-label="Open VisionAid single project">
      <div
        ref={sectionRef}
        className="relative h-[100vh] min-h-full overflow-hidden flex items-center justify-center group"
      >
        {/* Assistant color wave at top */}
        <svg
          className="absolute top-0 fill-dark w-full h-[150px] z-20 pointer-events-none"
          width="100%"
          height="100%"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <path
            className="fill-assistant"
            ref={pathRef}
            vectorEffect="non-scaling-stroke"
            d="M 0 0 C 40 16 75 10 100 0 L 0 0 Z"
          />
        </svg>
        <img
          ref={imgRef}
          src="/portfolio/6.jpg"
          alt="VisionAid"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 transition-colors duration-300 group-hover:bg-black/50" />

        <div className="relative z-10 text-center select-none">
          <div className="text-sm tracking-[4px] uppercase text-font-clr mb-3">Creative | Photography</div>
          <h2 className="text-[42px] md:text-[64px] lg:text-[84px] leading-[1.05] uppercase font-primary tracking-[2px] font-bold text-primary">
            VISIONAID
          </h2>
        </div>
      </div>
    </Link>
  );
};

export default NextProject;
