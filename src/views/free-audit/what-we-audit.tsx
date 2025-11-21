"use client";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
const WHAT_WE_AUDIT_DATA = [
  {
    heading: "Website & Conversion Review",
    para: "Is your site built to convert? We’ll assess UX, page speed, booking flows, and trust signals.",
  },
  {
    heading: "Local SEO & GBP Deep-Dive",
    para: "We check rankings, citations, reviews, categories, and GBP optimisation that actually moves the needle.",
  },
  {
    heading: "Content & Social Audit",
    para: "We evaluate your content topics, captions, video hooks, and consistency to lift engagement and reach.",
  },
];
const WhatWeAudit = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  useGSAP(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".audit-card");
      const numbers = gsap.utils.toArray(".audit-number");
      const headings = gsap.utils.toArray(".audit-heading");
      const paras = gsap.utils.toArray(".audit-para");

      // SplitType for headings + paragraphs
      headings.forEach((el) => {
        new SplitType(el as HTMLElement, { types: "words,chars" });
      });
      paras.forEach((el) => {
        new SplitType(el as HTMLParagraphElement, { types: "words" });
      });

      // Timeline animation
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 40%",
            scrub: false,
            once: true,
          },
        })
        // Cards Fade + Rise
        .from(
          cards,
          {
            opacity: 0,
            y: 60,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          },
          0
        )
        // Numbers animation
        .from(
          numbers,
          {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
          0.2
        )
        // Headings (SplitType)
        .from(
          ".audit-heading .char",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.015,
            ease: "power2.out",
          },
          0.3
        )
        // Paragraph words
        .from(
          ".audit-para .word",
          {
            opacity: 0,
            y: 12,
            duration: 0.4,
            stagger: 0.01,
            ease: "power1.out",
          },
          0.35
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);
  return (
    <div className="py-8 relative" ref={sectionRef}>
      <div className="absolute inset-0 w-full h-full bg-[url(/bg-two.svg)] bg-cover bg-center opacity-655"></div>
      <Wrapper>
        <h2 className="text-center text-[40px] text-white mb-8">
          WHAT WILL WE AUDIT
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {WHAT_WE_AUDIT_DATA.map((item, index) => (
            <div key={item.heading} className="relative audit-card">
              <div className="audit-number absolute z-3 top-0 left-0 text-[36px] h-[80px] w-[80px] border-5 border-primary flex justify-center items-center bg-tertiary font-bold text-primary rounded-full">
                0{index + 1}
              </div>
              <div
                className="bg-[url(/free-audit/what-we-audit.svg)] relative pt-20 px-4 h-full pb-6 rounded-xl bg-cover"
                // style={{
                //   clipPath: "polygon(100% 18%, 100% 100%, 0 99%, 0 1%)",
                // }}
              >
                {/* <div
                  className="absolute top-[16.3%] z-3 w-6 h-6 -right-[5px] rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(to right,#28797c 0%, #28797c 70%, #28797c 70%, #28797c 100%)",
                  }}
                ></div> */}
                <h3 className="audit-heading text-primary text-[26px] h-[80px] font-semibold text-center">
                  {item.heading}
                </h3>
                <p className="audit-para text-lg text-center">{item.para}</p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default WhatWeAudit;
