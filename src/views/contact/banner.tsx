"use client";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FooterBtn from "@/components/footer-btn";

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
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
          <h1 className="text-[40px] text-center uppercase text-secondary font-primary tracking-[2px] font-medium mb-[20px]">
            Look around you <br />
            everything is changing.
          </h1>
          <p className="lg:max-w-[80%] lg:mx-auto text-center text-[19px] mb-[20px] text-font-clr">
            Change can feel overwhelming, but it’s also an opportunity. Whether
            you’re building your brand or reimagining your marketing, we’re here
            to guide you every step of the way. Let’s shape what’s next,
            together.
          </p>
          <div className="flex justify-center">
            <FooterBtn
              href="/free-audit"
              bg="tertiary"
              color="tertiary"
              gap
              hoverColor="primary">
              REQUEST A FREE AUDIT
            </FooterBtn>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
