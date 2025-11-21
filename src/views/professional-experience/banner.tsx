"use client";
import Button from "@/components/button";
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
          end: "40% top", // Nice balance (custom sweet spot)
          scrub: true, // Smooth scroll-based animation
        },
      });
    },
    { scope: bannerRef }
  );

  return (
    <div className="pt-[180px] pb-[50px] relative" ref={bannerRef}>
      <div className="absolute inset-0 w-full h-full bg-[url(/bg-two.svg)] bg-cover bg-center opacity-25"></div>
      <Wrapper>
        <div
          className="pb-[60px] text-tertiary flex flex-col items-center text-center md:text-center md:item-center"
          ref={contentRef}
        >
          <h1 className="text-[50px] uppercase font-primary tracking-[2px] font-medium mb-[15px]">
            AT DENTOPIA WE OFFER A WIDE RANGE OF SERVICES TO SUPPORT YOUR GROWTH
          </h1>
          <p className="lg:max-w-[80%] lg:mx-auto text-[19px] mb-[15px] text-font-clr">
            At Dentopia Marketing, every service is designed with one goal in
            mind, to help your practice grow with clarity, confidence, and
            consistency. From high-performing websites and targeted SEO to
            branding, social media, and consultancy, we combine industry
            expertise with creative strategy to deliver solutions that
            strengthen your presence and attract the patients you want.
          </p>
          <div className="">
            <Button href="/" arrowBg="assistant">
              Get Started Now
            </Button>
            <FooterBtn href="/">Get Started Now</FooterBtn>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
