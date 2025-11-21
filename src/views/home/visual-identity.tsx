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
    text: "100% dental focus with proven growth results",
    icon: "/screen.svg",
    alt: "screen",
  },
  {
    text: "Creative marketing rooted in clinical understanding",
    icon: "/clock.svg",
    alt: "clock",
  },
  {
    text: "Trusted partner delivering measurable, lasting success",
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
        { scale: 1.2, duration: 0.5, ease: "power3.out" },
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
        className="relative mt-[20px] lg:my-[120px] flex-col flex lg:flex-row items-center  w-[calc(100%-((100vw-1200px)/2)+(50px/2)+(15px/2))] lg:pr-[50px] max-w-full lg:h-[80vh] overflow-hidden"
        ref={containerRef}
      >
        <div
          className="relative lg:absolute h-[300px] w-full lg:top-0 lg:left-0 lg:w-[70%] lg:h-full lg:min-h-[80vh] lg:px-0 overflow-hidden"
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
        <div className="lg:w-[40%] ml-auto z-10 relative p-[30px]  bg-[url(/bg-dot.png)] bg-tertiary text-white">
          <h2 className="text-[36px] uppercase text-primary font-primary">
            WHY DENTISTS CHOOSE DENTOPIA
          </h2>
          <p className=" mt-[13px] text-[18px] text-primary">
            Dentists choose us because we understand their world — combining
            strategy, creativity, and clinical insight to build trusted brands,
            attract patients, and help practices grow with confidence and
            integrity.
          </p>
          <ul className="flex flex-col gap-4 mt-3">
            {lists.map(({ text, icon, alt }, index) => (
              <li key={index} className="flex items-center gap-4 text-base">
                <span className="inline-flex shrink-0 w-10 h-10 items-center justify-center rounded-full border border-primary">
                  <Image src={icon} width={20} height={20} alt={alt} />
                </span>
                <span className="font-medium text-assistant">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-[15px]">
            <FooterBtn
              href="/services/logo-brand-design"
              bg="primary"
              color="assistant"
              hoverColor="tertiary"
              gap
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
