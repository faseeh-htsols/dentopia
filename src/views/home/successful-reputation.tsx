"use client";
import Wrapper from "@/components/wrapper";
import { BRANDS } from "@/constant/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef, useLayoutEffect } from "react";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const SuccessfulReputation = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  // useGSAP(
  //   () => {
  //     return () => {
  //       tween.scrollTrigger?.kill();
  //       tween.kill();
  //     };
  //   },
  //   { scope: svgRef } // scope to svg for clean kill on unmount
  // );
  useGSAP(
    () => {
      const svg = svgRef.current;
      const path = pathRef.current;
      if (!svg || !path) return;
      // 1️⃣ Determine screen size once GSAP runs (layout is ready)
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const startVals = { c1: 16, c2: 75, c3: 10 };
      const endVals = { c1: 0, c2: 55, c3: 0 };

      const tween = gsap.to(startVals, {
        c1: endVals.c1,
        c2: endVals.c2,
        c3: endVals.c3,
        ease: "none",
        onUpdate: () => {
          const d = `M 0 0 C 40 ${startVals.c1} ${startVals.c2} ${startVals.c3} 100 0 L 0 0 Z`;
          path.setAttribute("d", d);
        },
        scrollTrigger: {
          trigger: svg, // ✅ use the SVG, not the <path>
          // scroller: document.body, // explicit with Lenis
          start: "top bottom", // svg enters viewport
          end: "top 55%", // adjust to taste
          scrub: 1.5,
          // markers: true, // will now show consistently
          invalidateOnRefresh: true,
        },
      });

      if (!headingRef.current) return;

      // 2️⃣ Split text based on condition
      const split = new SplitType(headingRef.current, {
        types: isMobile ? "words" : "chars",
      });
      // 3️⃣ Choose targets conditionally
      const targets = isMobile ? split.words : split.chars;
      // 2️⃣ Animate characters on scroll
      gsap.from(targets, {
        opacity: 0,
        y: 40,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
          // markers: true, // ✅ markers now visible
        },
      });

      // 3️⃣ Cleanup on unmount
    },
    { scope: containerRef }
  ); // 🔥 No scope or dependencies — runs once after layout

  return (
    <>
      <div
        ref={containerRef}
        className="py-10 bg-[url(/bg-dot.png)] bg-secondary overflow-hidden"
      >
        <Wrapper>
          <div className="mb-6 flex flex-col gap-4">
            <h2
              ref={headingRef}
              className="text-primary text-center tracking-[2px] text-[40px] font-primary uppercase font-medium"
            >
              YOUR SUCCESS, OUR REPUTATION
            </h2>
            <p className="max-w-fit mx-auto text-[15px] border-b text-primary pb-2 border-primary uppercase">
              Our Clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
            {BRANDS.map((brand, index) => (
              <div
                key={index}
                className="flex justify-center items-center min-h-[190px] border-1 border-primary p-3"
              >
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  className="w-full h-[160px] object-contain"
                />
              </div>
            ))}
          </div>
        </Wrapper>
      </div>
      <div className="relative">
        <svg
          ref={svgRef}
          className="absolute top-0 fill-dark w-full h-[150px] z-10 bg-transparent"
          width="100%"
          height="100%"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <path
            className="fill-secondary"
            ref={pathRef}
            vectorEffect="non-scaling-stroke"
            d="M 0 0 C 40 16 75 10 100 0 L 0 0 Z"
          ></path>
        </svg>
      </div>
    </>
  );
};

export default SuccessfulReputation;
