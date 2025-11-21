"use client";
import Image from "next/image";
import React, { useRef } from "react";
import gsap from "gsap";
import HeadingTwo from "@/components/headingtwo";
import SplitType from "split-type";
import { useGSAP } from "@gsap/react";
import Wrapper from "@/components/wrapper";

const AUDIT_STEPS = [
  {
    text: "1- Find where your site loses enquiries",
  },
  {
    text: "2- Improve user journey, trust signals & copy",
  },
  {
    text: "3- Fix small issues wasting ad spend",
  },
  {
    text: "4- Increase conversions with an award-winning Dentopia build",
  },
];

function Audit() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const lastParaRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".limited-feature");
      if (!items.length) return;

      items.forEach((item) => {
        // initial hidden state for each pill
        // gsap.set(item, {
        //   clipPath: "inset(0% 100% 0% 0%)",
        //   opacity: 0,
        // });

        gsap.from(item, {
          clipPath: "inset(0% 100% 0% 0%)",
          opacity: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%", // 👈 when pill’s top hits near bottom of viewport
            // no 'end' needed for non-scrub tween
            toggleActions: "play none none none", // 👈 run once, no reverse
            // once: true, // 👈 extra safety: only fire
            // markers: true,
          },
        });
      });
      if (!headingRef.current) return;
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      // 2️⃣ Split text based on condition
      const split = new SplitType(headingRef.current, {
        types: isMobile ? "words" : "chars",
      });
      // 3️⃣ Choose targets conditionally
      const targets = isMobile ? split.words : split.chars;
      // 1️⃣ Split text after layout render
      // const titleSplit = new SplitType(headingRef.current, { types: "chars" });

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
        },
      });
      gsap.to(lastParaRef.current, {
        backgroundSize: "100%",
        scrollTrigger: {
          trigger: lastParaRef.current,
          start: "top 85%",
          end: "top 10%",
          scrub: true,
          // markers: true,
        },
      });
    },
    { scope: containerRef }
  );
  return (
    <div className="py-10 bg-secondary" ref={containerRef}>
      <Wrapper>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          <div className="lg:w-1/2 w-full">
            <Image
              src={"/awards-marketing.png"}
              width={500}
              height={500}
              alt="nuyu limited"
              className="w-full h-[400px] lg:h-[500px] object-contain"
            />
          </div>
          <div className="w-full lg:w-1/2">
            <div ref={headingRef}>
              <HeadingTwo className="text-primary mb-3 text-center lg:text-left">
                START WITH A FREE WEBSITE &amp; MARKETING AUDIT
              </HeadingTwo>
            </div>
            <p className="text-black text-lg mb-5 font-bold text-center lg:text-left">
              Instead of guessing, let&apos;s show you:
            </p>
            <div className="flex flex-col gap-3">
              {AUDIT_STEPS.map((item, idx) => (
                <div key={idx}>
                  <div className="limited-feature relative flex items-center w-full max-w-[480px] h-[62px]">
                    <Image
                      src={"/arrow-primary.png"}
                      width={500}
                      height={400}
                      quality={100}
                      alt="image"
                      className="w-full h-full"
                    />
                    <p className="absolute inset-0 flex items-center px-4 text-base md:text-lg text-black">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-primary px-10 py-1 mt-5">
          <p
            ref={lastParaRef}
            style={{
              WebkitTextStroke: "1px white",
              background: "linear-gradient(#f8eddb 0 100%) left / 0 no-repeat",
              color: "transparent",
              backgroundClip: "text",
            }}
            className="font-primary font-bold text-center text-[40px] w-fit mx-auto"
          >
            No obligation. No fluff. Just a clear, honest review.
          </p>
        </div>
      </Wrapper>
    </div>
  );
}

export default Audit;
