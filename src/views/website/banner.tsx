"use client";
import Button from "@/components/button";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  serviceMeta?: {
    slug: string;
    name: string;
    bannerTitle?: string; // can contain HTML for styling parts
  };
};

const Banner = ({ serviceMeta }: Props) => {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      // Scroll-based fade and move up animation
      gsap.to(contentRef.current, {
        y: -100, // Move up by 100px
        opacity: 0, // Fade to transparent
        ease: "none",
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top top", // Start when banner reaches top of viewport

          // --- Pick one of these 'end' options ---
          // end: "bottom top", // Slow, full fade (longest duration)
          // end: "center top", // Faster fade (half duration)
          // end: "25% top",    // Quick fade, ends early
          // end: "+=200",      // Fixed 200px scroll distance
          end: "40% top", // Nice balance (custom sweet spot)

          scrub: true, // Smooth scroll-based animation
        },
      });
    },
    { scope: bannerRef }
  );

  return (
    <div className="pt-[180px] relative" ref={bannerRef}>
      <div className="absolute inset-0 w-full h-full bg-[url(/bg-two.svg)] bg-cover bg-center opacity-25"></div>
      <Wrapper>
        <div className="pb-[80px] text-white" ref={contentRef}>
          <h1 className="text-[50px] uppercase font-primary tracking-[2px] font-medium mb-[20px]">
            {serviceMeta?.bannerTitle ? (
              <span
                dangerouslySetInnerHTML={{ __html: serviceMeta.bannerTitle }}
              />
            ) : (
              <>
                <span className="text-tertiary">Look around you </span> <br />
                everything is changing.
              </>
            )}
          </h1>
          <p className="max-w-[570px] text-[15px] mb-[20px] text-font-clr">
            What if the time has come for you to change? Starting a
            collaboration is easy! Order a free consultation or call back. We
            are always in touch and happy to cooperate with you
          </p>
          <div>
            <Button href="/" arrowBg="assistant">
              See More Works
            </Button>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
