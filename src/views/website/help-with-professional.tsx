"use client";
import FooterBtn from "@/components/footer-btn";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HelpWithProfessional = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      // Background image y-axis movement with scale down animation
      gsap.fromTo(
        imageRef.current,
        { y: "-15%" }, // Start with top part hidden
        {
          y: "15%", // End with bottom part hidden
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      className="py-[60px] sm:py-[90px] md:py-[120px] relative overflow-hidden"
      ref={containerRef}
    >
      <img
        src="/website/about-4.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        alt="image"
        ref={imageRef}
        style={{ scale: "1.3" }} // Increased scale to accommodate movement
      />
      <Wrapper>
        <div className="text-white relative z-10">
          <h2 className="mb-[20px] sm:mb-[25px] md:mb-[30px] text-[28px] sm:text-[32px] md:text-[40px] font-primary text-primary">
            {" "}
            Need help with professional <br className="hidden sm:block" />
            photography?{" "}
            <b className="text-primary">Let&apos;s work together!</b>
          </h2>
          <p className="max-w-full sm:max-w-[500px] md:max-w-[570px] text-xs sm:text-sm md:text-[15px] text-font-clr mb-[20px] sm:mb-[25px] md:mb-[30px]">
            In my work, I try to find the right balance between form and
            function. From technical drawings, all the way to the photographic
            renders, and the actual representations of my work as a designer, my
            philosophy is that of simplicity.{" "}
            <span className="block mb-[5px] sm:mb-[8px] md:mb-[10px]"></span>
            At the same time, my style is distinctly mine – uncluttered, with
            clean shapes and modern space-saving solutions.
          </p>
          <div>
            <FooterBtn href="/contact" hoverColor="secondary" contact>
              contact us
            </FooterBtn>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default HelpWithProfessional;
