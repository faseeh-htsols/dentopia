"use client";
import HeadingTwo from "@/components/headingtwo";
import Wrapper from "@/components/wrapper";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import React, { useRef } from "react";
import SplitType from "split-type";

function Celebrate() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const oofRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const simpleParaRef = useRef<HTMLDivElement | null>(null);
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

      // Animate characters on scroll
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
          // markers: true,
        },
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
          // markers: true,
        },
      });
      if (!oofRef.current) return;
      tl.from(oofRef.current, {
        clipPath: "inset(0 100% 0 0)",
      });
      tl.to(
        oofRef.current.querySelector("p"),
        {
          backgroundSize: "100%",
        }
        // sync with your clipPath animation
      );
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top 100%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
          // markers: true,
        },
      });
      tl2.from(boxRef.current, {
        clipPath: "inset(100% 0 0 0)",
      });
      gsap.from(simpleParaRef.current, {
        y: "100px",
        opacity: 0,
        scrollTrigger: {
          trigger: simpleParaRef.current,
          start: "top 100%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
          // markers: true,
        },
      });
      // // optional cleanup (if you want to revert the split on unmount)
      // return () => {
      //   titleSplit.revert();
      // };
    },
    { scope: containerRef }
  );

  return (
    <div className="py-10 bg-secondary font-primary" ref={containerRef}>
      <Wrapper>
        <div className="flex flex-col gap-5 lg:gap-0 justify-center items-center text-center">
          <div ref={headingRef}>
            <HeadingTwo>Celebrate Our Win with</HeadingTwo>
          </div>
          <div className="bg-primary p-1 text-secondary" ref={oofRef}>
            <p
              className="text-[40px]"
              style={{
                WebkitTextStroke: "2px white",
                background:
                  "linear-gradient(#f8eddb 0 100%) left / 0 no-repeat",
                color: "transparent",
                backgroundClip: "text",
              }}
            >
              20% OFF
            </p>
          </div>
          <p className="text-2xl lg:text-[40px] text-black">
            We’re proud to announce that Dentopia has won “Best Website Design”
            at the 2025 PRIVATE Dentistry Awards.
          </p>
          <p className="text-xl text-primary mb-4">
            This award recognises what we do best:
          </p>
          <div
            className="bg-[#E2CDB0] p-5 flex flex-col gap-3 items-center justify-center px-10"
            ref={boxRef}
          >
            <Image
              src={"/award-tag.png"}
              alt="tag"
              width={60}
              height={60}
              className="w-[60px] h-[60px]"
            />
            <p className="text-primary text-center text-2xl lg:text-2xl font-bold">
              Designing high-performing, patient-focused dental websites that
              actually convert not just look pretty.
            </p>
          </div>
          <p className="text-2xl lg:text-[40px] text-black" ref={simpleParaRef}>
            To celebrate, we’re giving something back to the practices who’ve
            backed us, trusted us, and those ready to level up.
          </p>
        </div>
      </Wrapper>
    </div>
  );
}

export default Celebrate;
