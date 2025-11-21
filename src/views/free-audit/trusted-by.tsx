"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANDS } from "@/constant/data";

gsap.registerPlugin(ScrollTrigger);

const TrustedBy = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = marqueeRef.current;
    const section = sectionRef.current;
    if (!el || !section) return;

    const singleRowWidth = el.scrollWidth / 2;

    // Marquee scroll linked to ScrollTrigger progress
    gsap.to(el, {
      x: () => -singleRowWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom", // starts when section enters
        end: "bottom top", // ends when section leaves
        scrub: 2, // smooth link between scroll and animation
      },
      modifiers: {
        x: (x) => {
          const num = parseFloat(x) % singleRowWidth;
          return `${num}px`;
        },
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="bg-secondary overflow-hidden py-5 w-full relative"
    >
      <h2 className="text-center text-[40px] text-primary font-semibold mb-4">
        Trusted By
      </h2>

      <div className="w-full bg-[url(/bg-dot.png)] overflow-hidden">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap will-change-transform"
        >
          <div className="flex gap-12">
            {BRANDS.concat(BRANDS).map((src, i) => (
              <img
                key={`brand-${i}`}
                src={src}
                alt={`Brand ${i + 1}`}
                className="w-auto h-[160px] object-contain inline-block"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedBy;
