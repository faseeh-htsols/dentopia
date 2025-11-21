"use client";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
import Button from "@/components/button";
import FooterBtn from "@/components/footer-btn";
gsap.registerPlugin(ScrollTrigger);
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
const VisualIdentity = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageContainer = useRef<HTMLDivElement | null>(null);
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

      // Step 1: Reveal (inset - full)
      tl.to(imageRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1,
        ease: "power3.out",
      });

      // Step 2: Scale (zoom out after reveal)
      tl.to(
        imageRef.current,
        { scale: 1, duration: 0.5, ease: "power3.out" },
        "-=0.3"
      );
      // Step 3: Parallax effect (on scroll)
      gsap.fromTo(
        imageRef.current,
        { y: "-20%" },
        {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: imageContainer.current,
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
    <div className="bg-secondary">
      <div></div>
      <div
        className="relative my-[120px] flex-col flex lg:flex-row items-center  w-[calc(100%-((100vw-1200px)/2)+(50px/2)+(15px/2))] lg:pr-[50px] max-w-full h-screen"
        ref={containerRef}
      >
        <div
          className="lg:absolute lg:top-0 lg:left-0 lg:w-[70%] lg:h-full min-h-[80vh] lg:px-0 px-5 overflow-hidden"
          ref={imageContainer}
        >
          <img
            src="/visual-identity-home-4.jpg"
            alt=""
            style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
            ref={imageRef}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:w-[40%] ml-auto z-10 relative p-[30px] md:p-[50px] lg:p-[80px] bg-[url(/bg-dot.png)] bg-tertiary text-white">
          <h2 className="text-[40px] uppercase text-primary font-primary">
            How is your visual identity?
          </h2>
          <p className="border-t border-brdr mt-[20px] pt-[20px] text-[15px] text-primary">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit laborum. Sed ut perspiciatis unde omnis iste
            natus sit .
          </p>
          <ul className="flex flex-col gap-4 mt-6">
            {lists.map(({ text, icon, alt }, index) => (
              <li key={index} className="flex items-center gap-4 text-base">
                <span className="inline-flex w-10 h-10 items-center justify-center rounded-full border border-primary">
                  <Image src={icon} width={20} height={20} alt={alt} />
                </span>
                <span className="font-medium text-assistant">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-[30px]">
            <FooterBtn
              href="/what-we-do/logo-brand-design"
              bg="primary"
              color="assistant"
              hoverColor="tertiary"
            >
              Learn More
            </FooterBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualIdentity;
