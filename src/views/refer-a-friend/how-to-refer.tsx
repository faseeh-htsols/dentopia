"use client";
import Wrapper from "@/components/wrapper";
import { REFER_FRIEND_HOW_TO_REFER } from "@/constant/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const HowToRefer = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const methodsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      methodsRef.current.forEach((method, i) => {
        if (method) {
          gsap.from(method, {
            opacity: 0,
            y: 60,
            duration: 0.8,
            delay: i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: method,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <>
      <div ref={containerRef} className="bg-assistant pt-10 ">
        <Wrapper>
          <h2
            ref={headingRef}
            className="text-[36px] md:text-[48px] font-primary uppercase text-center text-secondary mb-4">
            {REFER_FRIEND_HOW_TO_REFER.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-28 pb-10">
            {REFER_FRIEND_HOW_TO_REFER.methods.map((method, index) => (
              <div
                key={method.description}
                ref={(el) => {
                  methodsRef.current[index] = el;
                }}
                className=" ">
                <div className=" mb-6 p-5 flex items-center justify-center bg-secondary relative rounded-2xl w-fit mx-auto lg:mx-0">
                  <img
                    src={method.icon}
                    alt={method.description}
                    className={`w-16 h-14 ${index === 1 ? "-ml-2" : ""}`}
                  />
                  <div className="absolute -right-4 -top-4 bg-primary py-[2px] text-lg font-bold text-white border border-secondary rounded-full px-3">
                    0{index + 1}
                  </div>
                </div>
                <p
                  className="text-secondary text-[16px] leading-relaxed w-full lg:max-w-[300px] text-center lg:text-left"
                  dangerouslySetInnerHTML={{ __html: method.description }}></p>
              </div>
            ))}
          </div>
          <p className="text-secondary text-[16px] leading-relaxed text-center mb-5">
            Once they come on board, we’ll contact you to apply your £250
            credit.
          </p>
          <div className="border-2 border-secondary" />
        </Wrapper>
      </div>
    </>
  );
};

export default HowToRefer;
