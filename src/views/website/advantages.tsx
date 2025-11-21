"use client";
import Button from "@/components/button";
import FooterBtn from "@/components/footer-btn";
import Wrapper from "@/components/wrapper";
import { CHECK_OUR_SERVICES_WEB } from "@/constant/data";
import Image from "next/image";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Advantages = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Set refs for each card
  const setCardRef = (el: HTMLDivElement | null, index: number) => {
    cardsRef.current[index] = el;
  };

  useGSAP(
    () => {
      // Staggered fade animation for service cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 50, // Start slightly below
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.3, // Stagger delay: 0s, 0.3s, 0.6s
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div className="py-[60px] md:py-[90px] lg:py-[120px]" ref={containerRef}>
      <Wrapper>
        <div className="flex flex-col sm:flex-row justify-between mb-[30px] sm:mb-[40px] md:mb-[60px]">
          <div>
            <p className="tracking-[2px] sm:tracking-[3px] uppercase text-font-clr text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-primary before:left-0 before:rounded-full">
              <span>advantages</span>
            </p>
            <h2 className="text-[28px] sm:text-[32px] md:text-[40px] text-tertiary uppercase tracking-[1px] sm:tracking-[2px]">
              Let&apos;s Check{" "}
              <strong>
                Our <br className="hidden sm:block" /> Services
              </strong>
            </h2>
          </div>
          <div className="mt-4 sm:mt-0">
            <FooterBtn
              href="/services"
              color="tertiary"
              hoverColor="tertiary"
              gap
            >
              VIEW ALL SERVICES
            </FooterBtn>
          </div>
        </div>
        <div className="flex flex-col md:flex-row flex-wrap gap-6 md:gap-0">
          {CHECK_OUR_SERVICES_WEB.map((item, index) => (
            <div
              key={item.title}
              ref={(el) => setCardRef(el, index)}
              className={`w-full md:w-[calc(33.3%-30px)] md:mx-[calc(30px/2)] py-[30px] sm:py-[40px] md:py-[60px] px-[20px] sm:px-[30px] border border-brdr relative self-auto ${
                index === 1
                  ? "md:mt-[40px] lg:mt-[80px]"
                  : index == 2
                  ? "md:mt-[60px] lg:mt-[120px]"
                  : "md:mb-[60px] lg:mb-[120px]"
              }`}
            >
              <div
                className="absolute right-[20px] sm:right-[30px] md:right-[45px] opacity-20 top-[30px] sm:top-[40px] md:top-[50px] text-[10vw] md:text-[7vw] font-bold text-transparent"
                style={{ WebkitTextStroke: "1px sm:1.5px #ffffff1a" }}
              >
                0{index + 1}
              </div>
              <div className="pb-[15px] sm:pb-[20px]">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] md:w-[80px] md:h-[80px]"
                />
              </div>
              <h3 className="border-b border-brdr pb-[15px] sm:pb-[20px] mb-[15px] sm:mb-[20px] text-[18px] sm:text-[20px] md:text-[22px] font-primary text-primary uppercase font-medium">
                {item.title}
              </h3>
              <p className="max-w-full md:max-w-[570px] mt-[15px] sm:mt-[20px] text-font-clr text-sm sm:text-base">
                {item.para}
              </p>
              <div className="mt-[15px] sm:mt-[20px]">
                <Button
                  href="/"
                  color="assistant"
                  arrowBg="assistant"
                  text
                  exchange
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default Advantages;
