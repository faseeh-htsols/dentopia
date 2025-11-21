"use client";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);
const DENTIST_CHOOSE = [
  {
    heading: "Dental-only focus",
    para: "We work exclusively with UK dental practices, so you get insights that truly fit your world.",
  },
  {
    heading: "Action-First Reports",
    para: "Clear, practical recommendations no fluff, just fixes you can implement straight away.",
  },
  {
    heading: "Transparent KPIs",
    para: "We track what matters most: enquiries, calls, and bookings—not vanity metrics.",
  },
  {
    heading: "Flexible Delivery",
    para: "Use our plan to take action yourself, or let our team implement it for you.",
  },
];
const DentistChoose = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  useGSAP(
    () => {
      if (!headingRef.current) return;
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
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
      circleRefs.current.forEach((circle, i) => {
        const text = textRefs.current[i];
        const line = lineRefs.current[i];
        if (!circle || !text || !line) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: circle,
            start: "top 95%",
          },
        });

        // Circle reveal
        tl.from(line, {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.4,
          ease: "power2.out",
        });
        tl.from(circle, {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.4,
          ease: "power2.out",
        });

        // Text reveal (in sync)
        tl.from(
          text,
          {
            clipPath: "inset(0 100% 0 0)",
            duration: 0.4,
            ease: "power2.out",
          },
          ">" // start together
        );
      });
      // 3️⃣ Cleanup on unmount
    },
    { scope: containerRef }
  );
  return (
    <div className="bg-secondary py-8" ref={containerRef}>
      <Wrapper>
        <h2
          ref={headingRef}
          className="text-[40px] mb-5 text-center uppercase font-bold text-primary"
        >
          Why dentists choose Dentopia
        </h2>
        <div className="flex lg:flex-row flex-col justify-center gap-6 lg:gap-0 items-center">
          <div className="p-4 bg-primary rounded-full">
            <div className="bg-primary border-9 rounded-full p-6 border-tertiary">
              <img
                src="/free-audit/logo.svg"
                className="w-[250px] h-[250px] object-contain"
                alt="logo"
              />
            </div>
          </div>
          <div className="flex flex-col gap-7">
            {DENTIST_CHOOSE.map((item, index) => (
              <div
                key={item.heading}
                className={`flex gap-3  items-center ${
                  index === 0 || index === 3 ? "lg:-ml-24" : "lg:-ml-5"
                }`}
              >
                <div className="flex">
                  <div className="bg-assistant p-1 rounded-full self-center">
                    <div className="bg-assistant font-bold border border-dotted text-secondary border-secondary flex justify-center items-center  rounded-full text-2xl w-[60px] h-[60px]">
                      0{index + 1}
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center">
                    <div
                      className="h-[1px] bg-primary w-[60px]"
                      ref={(el) => {
                        lineRefs.current[index] = el;
                      }}
                    ></div>
                    <div
                      className="w-[10px] rounded-full h-[10px] bg-primary"
                      ref={(el) => {
                        circleRefs.current[index] = el;
                      }}
                    ></div>
                  </div>
                </div>
                <div
                  className="max-w-sm"
                  ref={(el) => {
                    textRefs.current[index] = el;
                  }}
                >
                  <h3 className="text-[22px] text-primary font-bold">
                    {item.heading}
                  </h3>
                  <p>{item.para}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default DentistChoose;
