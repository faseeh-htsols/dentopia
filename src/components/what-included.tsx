"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SplitType from "split-type";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Wrapper from "@/components/wrapper";
import FooterBtn from "./footer-btn";
import { IReadyToCta } from "@/types";

gsap.registerPlugin(ScrollTrigger);

interface Card {
  id: number;
  icon: string;
  hoverIcon: string;
  hoverBadge: string;
  badge: string;
  description: string;
}

interface WhatIncluded {
  title: string;
  title2: string;
  para: string;
  bgImage: string;
  bgBorderImage: string;
  bgCardImage: string;
  cardData: Card[];
}

interface WhatIncludedProps {
  data: WhatIncluded;
}

const WhatIncluded = ({ data }: { data: IReadyToCta }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const headingRef2 = useRef<HTMLHeadingElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      /** ⌨️ Typing effect with cursor following each character */
      // const split = new SplitType(headingRef.current!, { types: "chars" });

      // // Hide all characters initially
      // gsap.set(split.chars, { opacity: 0 });

      // // Create timeline for typing effect
      // const tl = gsap.timeline({
      //   scrollTrigger: {
      //     trigger: headingRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse",
      //   },
      // });

      // // Cursor blinking animation (continuous and faster)
      // let blinkTl: gsap.core.Timeline | null = null;
      // if (cursorRef.current) {
      //   blinkTl = gsap.timeline({ repeat: -1, yoyo: true });
      //   blinkTl.to(cursorRef.current, {
      //     opacity: 0,
      //     duration: 0.3,
      //     ease: "power1.inOut",
      //   });
      // }

      // // Animate each character with cursor following (slower with more stagger)
      // if (split.chars) {
      //   const staggerDelay = 0.08; // Slower typing speed

      //   split.chars.forEach((char, index) => {
      //     const charElement = char as HTMLElement;

      //     // Type the character
      //     tl.to(
      //       charElement,
      //       {
      //         opacity: 1,
      //         duration: 0.08,
      //         ease: "none",
      //       },
      //       index * staggerDelay
      //     );

      //     // Move cursor to follow the character
      //     if (cursorRef.current && split.chars && index < split.chars.length) {
      //       tl.to(
      //         cursorRef.current,
      //         {
      //           x: () => {
      //             // Calculate position after current character
      //             const rect = charElement.getBoundingClientRect();
      //             const headingRect =
      //               headingRef.current!.getBoundingClientRect();
      //             return rect.right - headingRect.left;
      //           },
      //           duration: 0.08,
      //           ease: "none",
      //         },
      //         index * staggerDelay
      //       );
      //     }
      //   });
      // }

      // // Kill the blinking animation and hide cursor after typing completes
      // if (cursorRef.current && blinkTl) {
      //   tl.call(
      //     () => {
      //       if (blinkTl) {
      //         blinkTl.kill();
      //       }
      //     },
      //     [],
      //     "+=0.3"
      //   );

      //   tl.to(
      //     cursorRef.current,
      //     {
      //       opacity: 0,
      //       duration: 0.2,
      //     },
      //     "+=0"
      //   );
      // }

      /** 🎞 Directional clipPath animation for each card */
      // cardsRef.current.forEach((card, i) => {
      //   const inner = card.querySelector(".card-inner");
      //   const innerImage = card.querySelector(".image");

      //   // Determine reveal direction based on row (every 3 cards)
      //   let clipFrom = "inset(100% 0% 0% 0%)"; // default bottom → top
      //   const clipTo = "inset(0% 0% 0% 0%)";

      //   if (i % 3 === 0) {
      //     // First column → Left-to-right
      //     clipFrom = "inset(0% 100% 0% 0%)";
      //   } else if (i % 3 === 1) {
      //     // Middle column → Top-to-bottom
      //     clipFrom = "inset(100% 0% 0% 0%)";
      //   } else {
      //     // Last column → Right-to-left
      //     clipFrom = "inset(0% 0% 0% 100%)";
      //   }

      //   const tl = gsap.timeline({
      //     scrollTrigger: {
      //       trigger: card,
      //       start: "top 95%",
      //       toggleActions: "play none none reverse",
      //     },
      //   });

      //   // Clip-path reveal
      //   tl.fromTo(
      //     inner,
      //     { clipPath: clipFrom },
      //     {
      //       clipPath: clipTo,
      //       duration: 0.8,
      //       ease: "power2.out",
      //     }
      //   );

      //   // Fade + slide inner content
      //   tl.to(
      //     innerImage,

      //     {
      //       opacity: 1,
      //       y: 0,
      //       ease: "power2.out",
      //     }
      //   );
      // });
      // 🟩 Bottom heading (headingRef2) bounce animation
      // const split2 = new SplitType(headingRef2.current!, { types: "chars" });
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      // 2️⃣ Split text based on condition
      const split = new SplitType(headingRef2.current!, {
        types: isMobile ? "words" : "chars",
      });
      // 3️⃣ Choose targets conditionally
      const targets = isMobile ? split.words : split.chars;
      gsap.from(targets, {
        scrollTrigger: {
          trigger: headingRef2.current,
          start: "top 95%",
          end: "bottom 80%",
          toggleActions: "play none none reverse",
          scrub: true,
          // markers: true,
        },
        opacity: 0,
        x: 20,
        stagger: 0.06,
        ease: "power1.out", // 🟩 bounce easing
        duration: 1.2,
      });
      gsap.fromTo(
        imageRef.current,
        { y: "-30%" },
        {
          y: "30%",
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
      ref={containerRef}
      // style={{
      //   backgroundImage: `url(${data.bgImage})`,
      // }}
      className="relative overflow-hidden bg-no-repeat bg-center bg-cover py-10"
    >
      <img
        src={data.bgImage}
        alt={data.title}
        // style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
        ref={imageRef}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <Wrapper>
        {/* Title */}

        {/* Cards grid */}

        {/* Footer Section */}
        <div className="flex relative flex-col justify-center items-center rounded-lg gap-6 bg-[#E2CDB0] w-full mt-12 py-8 px-4">
          <h2
            className="text-[#28797C] font-bold text-[40px] leading-tight uppercase text-center"
            ref={headingRef2}
          >
            {data.title}
          </h2>
          <p className="text-black text-[15px] lg:text-[24px] font-normal leading-[26px] text-center">
            {data.para}
          </p>
          <div className="flex justify-center">
            <FooterBtn
              href="/contact"
              bg="primary"
              color="primary"
              hoverColor="tertiary"
              gap
              textSize="base"
            >
              Get A Quote
            </FooterBtn>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default WhatIncluded;
