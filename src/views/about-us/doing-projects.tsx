"use client";

import Wrapper from "@/components/wrapper";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);

// Reusable morphing icon: chevron-down ↔ minus
const AccordionIcon = ({ open }: { open: boolean }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  // Keep paths simple & compatible for crisp morphing
  const ARROW_D = "M6 9 L12 15 L18 9"; // chevron down
  const MINUS_D = "M5 12 L19 12"; // minus

  useEffect(() => {
    if (!pathRef.current) return;

    gsap.to(pathRef.current, {
      duration: 0.1,
      morphSVG: open ? MINUS_D : ARROW_D,
      ease: "power2.inOut",
    });
    // Optional subtle scale polish (kept neutral here)
    gsap.to(svgRef.current, {
      duration: 0.1,
      opacity: 1,
      scale: 1,
      ease: "power2.inOut",
      transformOrigin: "50% 50%",
    });
  }, [open]);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <path
        ref={pathRef}
        d={ARROW_D}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </svg>
  );
};

const DoingProjects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  // Open the first panel by default so the right column is taller than the left
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);

  const accordionItems = [
    {
      number: "1",
      title: "Our Mission",
      content:
        "Our mission is to help dental practices grow confidently through strategic, creative, and industry-focused marketing that strengthens brands, builds trust, and drives meaningful patient engagement.",
    },
    {
      number: "2",
      title: "Our Vision",
      content:
        "Our vision is to lead dental marketing in the UK by delivering innovative, high-quality solutions that empower practices to thrive in an ever-evolving digital world.",
    },
    {
      number: "3",
      title: "Our Goals",
      content:
        "Our goal is to provide measurable growth, long-term partnerships, and consistently excellent marketing solutions that elevate dental practices and keep them ahead of patient expectations and industry trends.",
    },
  ];

  useGSAP(() => {
    if (!leftRef.current || !rightRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Pure pin — start when right's top hits top, end when right's bottom hits bottom
      const calcEnd = () => {
        const leftH = leftRef.current?.offsetHeight || 0;
        const rightH = rightRef.current?.scrollHeight || 0;
        const delta = Math.max(0, rightH - leftH);
        if (process.env.NODE_ENV !== "production") {
          console.log("[DoingProjects] heights:", { leftH, rightH, delta });
        }
        return "-=" + Math.max(-11000, delta - 110); // relative distance so bottoms align
      };
      const calcStart = () => {
        const leftH = leftRef.current?.offsetHeight || 0;
        const rightH = rightRef.current?.scrollHeight || 0;
        const delta = Math.max(0, rightH - leftH);
        if (process.env.NODE_ENV !== "production") {
          console.log("[DoingProjects] heights:", { leftH, rightH, delta });
        }
        return "=" + Math.max(-9000, delta - 90); // relative distance so bottoms align
      };
      // tune this number
      const st = ScrollTrigger.create({
        trigger: leftRef.current,
        start: calcStart,
        endTrigger: rightRef.current,
        end: calcEnd, // your existing function
        pin: leftRef.current,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      // Ensure a layout pass then refresh so end value accounts for pin spacing
      if (typeof window !== "undefined") {
        requestAnimationFrame(() => {
          // eslint-disable-next-line no-console
          if (process.env.NODE_ENV !== "production")
            console.log("[DoingProjects] rAF refresh");
          // ScrollTrigger.refresh();
        });
      }

      return () => st.kill();
    });

    // mobile: no pin; nothing to do
    mm.add("(max-width: 768px)", () => {});

    // const onResize = () => ScrollTrigger.refresh();
    // window.addEventListener("resize", onResize);

    return () => {
      mm.revert();
      // window.removeEventListener("resize", onResize);
    };
  }, []);

  // Refresh after accordion transitions so end position stays perfect
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => clearTimeout(t);
  }, [activeAccordion]);

  const toggleAccordion = (index: number) =>
    setActiveAccordion((prev) => (prev === index ? null : index));

  return (
    <div
      ref={sectionRef}
      className="pt-6 lg:pt-0 bg-tertiary bg-[url(/bg-dot.png)] relative text-white"
    >
      <Wrapper>
        {/* Put the visual top offset on the row (not on the pinned column) */}
        <div className="flex flex-col md:flex-row relative md:pt-20">
          {/* Short, centered divider (isolated) */}
          <div className="hidden md:block relative left-1/2 top-0 -translate-x-1/2 -translate-y-1 w-px h-100 bg-gray-700" />

          {/* LEFT: pinned/moving */}
          <div ref={leftRef} className="w-full md:w-1/2 md:pr-12 mb-8 md:mb-0">
            <h2 className="text-4xl font-bold uppercase text-primary leading-tight mb-8">
              Our Values At Dentopia
            </h2>
            <p className="text-assistant text-[18px] leading-relaxed pb-2">
              <strong>Integrity</strong> - Honest advice. Transparent reporting.
              No shortcuts. <br />
            </p>
            <p className="text-assistant text-[18px] leading-relaxed pb-2">
              <strong>Creativity</strong> - Modern, bold, standout design and
              ideas.{" "}
            </p>
            <p className="text-assistant text-[18px] leading-relaxed pb-2">
              <strong>Impact</strong> - Everything we do must deliver results.{" "}
            </p>
            <p className="text-assistant text-[18px] leading-relaxed pb-2">
              <strong>Partnership</strong> - We work with you, not for you.{" "}
            </p>
            <p className="text-assistant text-[18px] leading-relaxed pb-2">
              <strong>Excellence</strong> - Every deliverable is produced to the
              highest standard.
            </p>
          </div>

          {/* RIGHT: static accordion; slightly larger panels so there's real scroll distance */}
          <div ref={rightRef} className="w-full md:w-1/2 md:pl-12">
            <div className="md:pt-0">
              {accordionItems.map((item, index) => (
                <div key={index} className="mb-8">
                  {/* Header */}
                  <button
                    type="button"
                    className="w-full flex items-center cursor-pointer group py-6 text-left"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={activeAccordion === index}
                  >
                    <div className="w-8 h-8 rounded-full  flex items-center justify-center mr-6 text-sm font-medium text-white bg-primary transition-colors">
                      {item.number}
                    </div>
                    <h3 className="text-xl font-medium  flex-1">
                      {item.title}
                    </h3>

                    {/* Morphing icon */}
                    <div className="ml-4">
                      <AccordionIcon open={activeAccordion === index} />
                    </div>
                  </button>

                  {/* Content – increased max height */}
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-in-out ${
                      activeAccordion === index
                        ? "max-h-[560px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pl-14 pr-8 pb-6">
                      <p className="text-assistant text-lg leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>

                  {index < accordionItems.length - 1 && (
                    <div className="border-b border-primary" />
                  )}
                </div>
              ))}
            </div>
            {/* Spacer removed: revert to original height */}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default DoingProjects;
