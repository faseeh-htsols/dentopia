"use client";
import Wrapper from "@/components/wrapper";
import Image from "next/image";
import FooterBtn from "@/components/footer-btn";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
// Match Home visual-identity list style (icons + text)
const lists = [
  {
    text: "Beautiful And Easy To Understand UI",
    icon: "/screen.svg",
    alt: "screen",
  },
  { text: "Fast And Reliable Performance", icon: "/clock.svg", alt: "clock" },
  {
    text: "Responsive Design For All Device",
    icon: "/computer.svg",
    alt: "computer",
  },
];

const TechnologyVisualIdentity = () => {
  const imageContainer = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: imageContainer.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Step 1: Reveal (inset → full)
      tl.to(
        imageRef.current,
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power3.out" } // reveal fully
      );

      // Step 2: Scale (zoom out after reveal)
      tl.to(
        imageRef.current,
        { scale: 1, duration: 0.5, ease: "power3.out" },
        "-=0.3" // overlap a bit for smoothness
      );
      // Step 3: Parallax effect (on scroll)
      gsap.to(imageContainer.current, {
        marginBottom: "0",
        ease: "none",
        scrollTrigger: {
          trigger: imageContainer.current, // if using locomotive-scroll
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef }
  );
  return (
    <div ref={containerRef}>
      <Wrapper>
        <div className="grid  grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0">
          <div
            className="overflow-hidden max-h-[400px] sm:max-h-[500px] md:max-h-[600px] lg:max-h-[700px] mb-4 sm:mb-6 lg:mb-8 order-2 lg:order-1"
            ref={imageContainer}
          >
            <div className="relative  overflow-hidden h-[95%]">
              <div className="absolute bg-black inset-0 h-full w-full"></div>
              <img
                src="/about-3.jpg"
                className="w-full h-full object-cover relative"
                style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
                ref={imageRef}
                alt=""
              />
            </div>
          </div>
          <div className="p-[30px] sm:p-[40px] md:p-[60px] lg:p-[80px] mt-0 lg:mt-[30px] bg-[url(/bg-dot.png)] bg-assistant text-white order-1 lg:order-2">
            <p className="tracking-[2px] sm:tracking-[3px] font-medium text-font-clr text-xs sm:text-sm inline-block mb-[5px] sm:mb-[8px] md:mb-[10px] pl-[20px] sm:pl-[25px] relative before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] sm:before:w-[10px] md:before:w-[12px] before:left-0 before:rounded-full before:h-[8px] sm:before:h-[10px] md:before:h-[12px] before:bg-primary">
              TECHNOLOGY
            </p>
            <h2 className="text-[40px] uppercase text-primary font-primary">
              How is your visual identity?
            </h2>
            <p className="border-t border-brdr mt-[20px] pt-[20px] text-[15px] text-font-clr">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit laborum. Sed ut perspiciatis unde omnis
              iste natus sit .
            </p>
            <ul className="flex flex-col gap-4 mt-6">
              {lists.map(({ text, icon, alt }, index) => (
                <li key={index} className="flex items-center gap-4 text-base">
                  <span className="inline-flex w-10 h-10 items-center justify-center rounded-full border border-primary">
                    <Image src={icon} width={20} height={20} alt={alt} />
                  </span>
                  <span className="font-medium">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-[30px]">
              <FooterBtn
                href="/what-we-do/logo-brand-design"
                bg="tertiary"
                color="secondary"
                hoverColor="primary"
              >
                Learn More
              </FooterBtn>
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default TechnologyVisualIdentity;
