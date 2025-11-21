"use client";

import Button from "@/components/button";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BannerProps {
  data: {
    subtitle?: string;
    title?: string;
    highlight?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
}

const Banner: React.FC<BannerProps> = ({ data }) => {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    // Scroll-based fade and move up animation
    gsap.to(contentRef.current, {
      y: -100, // Move up by 100px
      opacity: 0, // Fade to transparent
      ease: "none",
      scrollTrigger: {
        trigger: bannerRef.current,
        start: "top top", // when banner hits top of viewport
        end: "40% top", // fade completes after 40% scroll
        scrub: true, // ties animation to scroll
      },
    });
  }, []);

  return (
    <div
      ref={bannerRef}
      className="relative overflow-hidden pt-[120px] sm:pt-[140px] md:pt-[120px]"
    >
      <div className="absolute inset-0 w-full h-full bg-[url(/bg-two.svg)] bg-cover bg-center opacity-25"></div>

      <Wrapper>
        <div className="text-white pb-[40px] sm:pb-[40px] " ref={contentRef}>
          {data.subtitle && (
            <p className="tracking-[2px] sm:tracking-[3px] uppercase text-font-clr text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-tertiary before:left-0 before:rounded-full">
              <span>{data.subtitle}</span>
            </p>
          )}
          {(data.title || data.highlight) && (
            <h1 className="uppercase text-center font-primary text-primary  tracking-[2px] font-medium mb-[20px] text-[40px] leading-tight">
              {data.title} <br />
              <span
                className="text-secondary"
                dangerouslySetInnerHTML={{ __html: data.highlight || "" }}
              ></span>
            </h1>
          )}
          {data.description && (
            <p className=" text-center text-[19px] mb-[20px] text-white lg:max-w-[80%] lg:mx-auto">
              {data.description}
            </p>
          )}
          {data.buttonText && data.buttonLink && (
            <div>
              <Button href={data.buttonLink} arrowBg="assistant">
                {data.buttonText}
              </Button>
            </div>
          )}
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
