"use client";
import Wrapper from "@/components/wrapper";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
const innerdata = [
  "LET US KNOW WHAT YOU'D LIKE TO AUDIT",
  "We do the leg work",
  "WE SHARE OUR FINDINGS WITH A PROPOSAL",
  "CALL TO TAKE YOU THROUGH THE FINDINGS",
];
const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  useGSAP(() => {
    gsap.fromTo(
      imageRef.current,
      { y: "-20%" },
      {
        y: "20%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
    // Title inside circleRef

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: circleRef.current,
        start: "top bottom",
        end: "100px",
      },
    });
    tl.from(circleRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 1,
      ease: "power2.out",
    });
    circleRefs.current.forEach((circle, i) => {
      const text = textRefs.current[i];
      if (!circle || !text) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: circle,
          start: "top 85%",
          once: true,
        },
      });

      // Circle reveal
      tl.from(circle, {
        clipPath: "inset(0 100% 0 0)",
        duration: 0.3,
        ease: "power2.out",
      });

      // Text reveal (in sync)
      tl.from(
        text,
        {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.3,
          ease: "power2.out",
        },
        ">" // start together
      );
    });
  });

  const primaryColor = "#10b981"; // emerald-500
  const width = "10px";

  return (
    <div className="relative overflow-hidden py-10" ref={containerRef}>
      <img
        src="/free-audit/how-it-works-bg.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
        ref={imageRef}
      />
      <Wrapper>
        <div className="relative">
          <div className="flex justify-center flex-col lg:flex-row items-center gap-4 lg:gap-16">
            <div
              className="p-1 relative border rounded-full border-secondary"
              ref={circleRef}
            >
              <div className="p-2 bg-primary rounded-full">
                <h2 className="text-[40px] text-center bg-secondary text-primary w-[200px] flex justify-center items-center h-[200px] rounded-full">
                  How It Works
                </h2>
              </div>
              <div className="absolute hidden lg:block -right-[60px] top-[32px] rotate-55 bg-[url(/free-audit/rounded.svg)] h-[200px] w-[190px]"></div>
            </div>
            <div className="flex flex-col gap-5 relative">
              {innerdata.map((item, index) => (
                <div
                  key={item}
                  className={`flex items-center relative ${
                    index === 0 || index === 3 ? "lg:-ml-11" : ""
                  }`}
                >
                  <div
                    className={`absolute hidden lg:block h-[10px] w-[10px] bg-secondary rounded-full ${
                      index === 0
                        ? "top-full -left-[25px]"
                        : index === 1
                        ? "top-[52%] -left-[45px]"
                        : index === 2
                        ? "top-[14%] -left-[43px]"
                        : "-top-[9%] -left-[24px]"
                    }`}
                  ></div>
                  <div
                    className={`absolute left-3 ${
                      index === 0
                        ? "top-[90%]"
                        : index === 1
                        ? "top-[50%]"
                        : index === 2
                        ? "top-[40%]"
                        : "top-[20%]"
                    }`}
                  >
                    <div
                      className={`line-animated lg:block hidden absolute right-0 w-[44px] h-[1px] ${
                        index === 0
                          ? "rotate-130"
                          : index === 1
                          ? "-rotate-12 w-[48px]"
                          : index === 2
                          ? "w-[46px] rotate-30"
                          : "rotate-65 -right-1"
                      }`}
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, #f8eddb, #f8eddb 50%, transparent 50%, transparent 100%)",
                        backgroundSize: "11px 1px",
                      }}
                    ></div>
                  </div>
                  <div
                    ref={(el) => {
                      circleRefs.current[index] = el;
                    }}
                    className="border p-1 border-secondary rounded-full relative"
                  >
                    <div className="bg-primary relative z-[3] p-1 rounded-full">
                      <h3 className="text-[24px] text-center bg-secondary text-primary w-[60px] flex justify-center items-center h-[60px] rounded-full">
                        0{index + 1}
                      </h3>
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      textRefs.current[index] = el;
                    }}
                    className="bg-secondary p-4 relative z-[2] uppercase pl-9 rounded-r-full -ml-6"
                  >
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default HowItWorks;
