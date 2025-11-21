"use client";
import Wrapper from "@/components/wrapper";
import { REFER_FRIEND_WHATS_IN_FOR_YOU } from "@/constant/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Rewards = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const rewardBoxesRef = useRef<(HTMLDivElement | null)[]>([]);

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

      rewardBoxesRef.current.forEach((box, i) => {
        if (box) {
          gsap.from(box, {
            opacity: 0,
            scale: 0.9,
            duration: 0.8,
            delay: i * 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: box,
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
    <div ref={containerRef} className="bg-secondary py-10 ">
      <Wrapper>
        <h2
          ref={headingRef}
          className="text-[36px] md:text-[48px] font-primary uppercase text-center text-primary mb-4">
          {REFER_FRIEND_WHATS_IN_FOR_YOU.heading}
        </h2>

        <div className="flex flex-col lg:flex-row justify-center gap-5">
          {/* Main Rewards Box */}
          {REFER_FRIEND_WHATS_IN_FOR_YOU.data.map((item, index) => (
            <div
              ref={(el) => {
                rewardBoxesRef.current[index] = el;
              }}
              className="border-2 border-primary p-2 rounded-full"
              key={item.heading}>
              <div className="bg-white w-[370px] lg:w-[290px] h-[370px] lg:h-[290px] rounded-full pt-2 pb-8 px-8 text-center flex flex-col justify-evenly">
                <div className="w-[70px] h-[70px] mx-auto bg-primary flex justify-center items-center rounded-full">
                  <img
                    className={`w-[40px] h-[40px] ${index === 0 ? "mt-2" : ""}`}
                    src={item.image}
                    alt={item.heading}
                  />
                </div>
                <h3 className="text-2xl text-center text-primary font-semibold">
                  {item.heading}
                </h3>
                <p>{item.para}</p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default Rewards;
