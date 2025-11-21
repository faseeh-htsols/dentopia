"use client";
import Button from "@/components/button";
import Wrapper from "@/components/wrapper";
import Image from "next/image";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Agency = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstImageRef = useRef<HTMLImageElement | null>(null);
  const secondImageRef = useRef<HTMLImageElement | null>(null);
  const weAreTextRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      // X-axis animation for "We Are" text
      gsap.to(weAreTextRef.current, {
        x: () => window.innerWidth * 0.1, // Move based on screen width (adjust multiplier as needed)
        ease: "none", // Linear movement tied to scroll
        scrollTrigger: {
          trigger: weAreTextRef.current,
          start: "top bottom", // Start when "we are" enters viewport
          end: "+=1200", // Continue for 2000px of scrolling (adjust as needed)
          scrub: true, // Directly tied to scroll position
        },
      });

      // First image parallax with scaling effect
      const firstImageTl = gsap.timeline({
        scrollTrigger: {
          trigger: firstImageRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      firstImageTl.fromTo(
        firstImageRef.current,
        { scale: 1.4 },
        { scale: 1, duration: 0.8, ease: "power3.out" }
      );

      // Parallax effect on scroll for first image
      gsap.fromTo(
        firstImageRef.current,
        { y: "-20%" },
        {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: firstImageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Second image clipPath animation
      gsap.fromTo(
        secondImageRef.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: secondImageRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      className="py-[60px] md:py-[90px] lg:py-[120px] bg-[url(/bg-dot.png)] bg-assistant"
      ref={containerRef}
    >
      <Wrapper>
        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[55%] w-[85%] md:w-[80%] lg:w-[75%] bg-dark"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] md:gap-[30px]">
            <div className="relative mb-[20px] md:mb-[30px] h-fit">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-primary uppercase text-primary leading-tight md:leading-[calc(95+10px)]">
                <span
                  className="text-transparent block"
                  style={{ WebkitTextStroke: "1px #fff" }}
                  ref={weAreTextRef}
                >
                  we are
                </span>
                <span>BLACK DSN</span>
                <span className="pl-[30%] md:pl-[40%] lg:pl-[50%] text-right inline-block relative z-[2]">
                  AGENCY
                </span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-[35%_65%] gap-[15px] md:gap-[30px] mt-4 md:mt-0">
                <div className="self-center">
                  <Button href="/about-us" text arrowBg="dark">
                    About us
                  </Button>
                </div>
                <div className="text-left sm:text-right text-font-clr text-sm md:text-base">
                  We build and activate brands through cultural insight,
                  strategic vision, and the power of emotion across every
                  element of its expression.
                </div>
              </div>
            </div>
            <div className="relative h-[300px] overflow-hidden md:h-auto md:max-h-full">
              <Image
                src={"/website/about-1.jpg"}
                alt="image"
                width={500}
                height={500}
                className="w-full md:absolute left-0 top-0 h-full md:h-[calc(100%+40px)] object-cover"
                ref={firstImageRef}
              />
            </div>
          </div>
          <div className="pr-0 md:pr-[30px] lg:pr-[60px] relative h-[30vh] md:h-[40vh] lg:h-[50vh] mt-6 md:mt-0">
            <Image
              src={"/website/about-2.jpeg"}
              alt="image"
              width={600}
              height={600}
              className="w-full h-full object-cover"
              ref={secondImageRef}
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            />
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Agency;
