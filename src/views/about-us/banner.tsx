"use client";

import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FooterBtn from "@/components/footer-btn";

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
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
        // onEnter: () => {
        //   ScrollTrigger.refresh();
        // },
      },
    });
  }, []);

  return (
    <div
      ref={bannerRef}
      className="relative overflow-hidden pt-[120px] sm:pt-[140px] md:pt-[160px] lg:pt-[180px]"
    >
      {/* Background */}
      <div className="absolute inset-0 w-full h-full bg-[url(/bg-two.svg)] bg-cover bg-center opacity-25"></div>

      <Wrapper>
        <div
          className="text-white pb-[40px] sm:pb-[60px] lg:pb-[80px]"
          ref={contentRef}
        >
          <div className="flex justify-center">
            <p className="tracking-[2px] mb-3 sm:tracking-[3px] uppercase text-font-clr text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-tertiary before:left-0 before:rounded-full">
              <span>ABOUT US</span>
            </p>
          </div>
          <h1 className="uppercase text-center font-primary text-secondary  tracking-[2px] font-medium mb-[20px] text-[40px] leading-tight">
            WHERE DENTAL VISION MEETS <br />
            <span className="text-white">DIGITAL EXCELLENCE</span>
          </h1>
          <p className="lg:max-w-[80%] lg:mx-auto text-center text-[19px]  mb-[20px] text-font-clr">
            Dentopia was built to give practices the marketing support they
            deserve—strategic, beautifully crafted, and clinically informed.
            From websites to social media, we partner with you to build a brand
            that inspires trust and drives new patient enquiries.
          </p>
          <div className="flex justify-center">
            <FooterBtn
              href="/contact"
              gap
              bg="tertiary"
              color="tertiary"
              hoverColor="primary"
            >
              Get Started Now
            </FooterBtn>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
