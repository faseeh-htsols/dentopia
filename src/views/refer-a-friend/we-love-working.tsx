"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
import FooterBtn from "@/components/footer-btn";
gsap.registerPlugin(ScrollTrigger);
const lists = [
  "We understand the dental industry inside out.",
  "We combine creativity, strategy, and clinical credibility.",
  "We deliver measurable growth and long-term brand value.",
  "We act as your in-house marketing partner not just another agency.",
];
const WeLoveWorking = () => {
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
    <div className="bg-primary">
      <div>
        <div
          className="relative py-[120px] flex-col flex lg:flex-row items-center  w-[calc(100%-((100vw-1200px)/2)+(50px/2)+(15px/2))] lg:pr-[50px] max-w-full lg:h-[80vh] overflow-hidden"
          ref={containerRef}>
          <div
            className="relative lg:absolute h-[300px] w-full lg:top-0 lg:left-0 lg:w-[70%] lg:h-full lgh-[80vh] lg:px-0 overflow-hidden"
            ref={imageContainer}>
            <img
              src="/refer-a-friend/love-working.jpg"
              alt=""
              style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
              ref={imageRef}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:w-[50%] ml-auto my-2 z-10 relative p-[30px]  bg-[url(/bg-dot.png)] bg-tertiary text-white">
            <h2 className="text-[36px] uppercase text-primary font-primary">
              Why Dentists Love Working with Us
            </h2>
            <ul className="flex flex-col gap-4 mt-3">
              {lists.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 text-base bg-secondary p-2">
                  <span className="inline-flex w-10 h-10 bg-assistant font-bold text-white text-[20px] justify-center items-center shrink-0">
                    0{index + 1}
                  </span>
                  <span className="font-medium text-black">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-black">
              Your referral won’t just get a marketing agency — they’ll get a
              dedicated partner who speaks their language.
            </p>
            <div className="mt-3">
              <FooterBtn
                href="#refer-form"
                bg="primary"
                color="primary"
                hoverColor="tertiary"
                gap>
                REFER A FRIEND
              </FooterBtn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeLoveWorking;
