"use client";
import Wrapper from "@/components/wrapper";
import { REFER_FRIEND_HOW_IT_WORKS } from "@/constant/data";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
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
      // Animate heading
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

      // Animate cards
      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.from(card, {
            opacity: 0,
            y: 60,
            duration: 0.8,
            delay: i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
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
    <div
      ref={containerRef}
      className="bg-secondary py-16 md:py-20 relative overflow-hidden"
    >
      <img
        src="/free-audit/how-it-works-bg.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
        ref={imageRef}
      />
      <Wrapper>
        <h2
          ref={headingRef}
          className="text-[36px] md:text-[48px] font-primary uppercase text-center text-secondary mb-12"
        >
          {REFER_FRIEND_HOW_IT_WORKS.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {REFER_FRIEND_HOW_IT_WORKS.steps.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="relative py-4 ps-4"
            >
              <div className="bg-secondary absolute left-0 top-0 w-[80%] h-full"></div>

              <div className="bg-white p-3 h-full relative">
                {/* <div className="w-20 h-20 mb-6 flex items-center justify-center">
                  <img
                    src={step.icon}
                    alt={step.title}
                    className="w-full h-full object-contain"
                  />
                </div> */}
                {/* <div className="bg-tertiary text-primary text-[14px] font-bold px-4 py-1 rounded-full mb-4">
                  {step.badge}
                </div> */}
                <div className="absolute top-2 right-0 bg-primary py-2 px-5 rounded-l-full text-[25px] text-white">
                  0{index + 1}
                </div>
                <h3 className="text-[26px] pt-5 w-[80%] font-primary text-primary uppercase mb-2">
                  {step.title}
                </h3>
                <p className=" text-[16px] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default HowItWorks;
