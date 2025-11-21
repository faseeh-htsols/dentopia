"use client";
import React, { useRef } from "react";
import Wrapper from "@/components/wrapper";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LottiePlayer from "@/components/lottie-player";
import type { AnimationItem } from "lottie-web";
import { IThreeBenefits } from "@/types";

gsap.registerPlugin(ScrollTrigger);

// interface Card {
//   id: number;
//   icon: string; // path to Lottie JSON in /public
//   title: string;
//   description: string;
// }
// interface WhyEveryDentalData {
//   // title: string;
//   // description: string;
//   // imageSrc: string;
//   bgImage: string;
//   cardData: Card[];
// }
// interface Props {
//   data: WhyEveryDentalData;
// }

const WhyEveryDental = ({ data }: { data: IThreeBenefits }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftContentRef = useRef<HTMLDivElement | null>(null);
  const rightContentRef = useRef<HTMLImageElement | null>(null);

  const cardsRef = useRef<HTMLDivElement[]>([]);
  const lottieRefs = useRef<(AnimationItem | null)[]>([]);
  const readyCount = useRef(0);

  useGSAP(
    () => {
      // Entrances
      gsap.to(leftContentRef.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: leftContentRef.current, start: "top 80%" },
      });

      gsap.to(rightContentRef.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: rightContentRef.current, start: "top 90%" },
      });

      // Stagger the card entrances (independent of lottie)
      cardsRef.current.forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            delay: i * 0.12,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    },
    { scope: containerRef }
  );

  // Create a trigger for each Lottie only when that Lottie is ready
  const handleLottieReady = (index: number) => (anim: AnimationItem) => {
    lottieRefs.current[index] = anim;

    // Attach a ScrollTrigger to the card (reliable height)
    const triggerEl = cardsRef.current[index];
    if (triggerEl) {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top 90%",
        onEnter: () => anim.goToAndPlay(0, true), // play full
        onLeaveBack: () => anim.goToAndStop(0, true), // reset when scrolling back
      });
    }

    // Once all lotties are ready, refresh positions once
    readyCount.current += 1;
    // if (readyCount.current === lottieRefs.current.length) {
    //   // small delay to ensure DOM & triggers are in place
    //   gsap.delayedCall(0.05, () => ScrollTrigger.refresh());
    // }
  };

  return (
    <div
      ref={containerRef}
      // style={{ backgroundImage: `url(${data.bgImage})` }}
      className="relative overflow-hidden bg-no-repeat bg-cover bg-center py-5 lg:py-10 bg-secondary"
    >
      <Wrapper>
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <div
            ref={leftContentRef}
            className="space-y-6 flex flex-col justify-center items-center w-full -translate-x-full opacity-0"
          >
            <h2 className="text-primary font-bold text-[40px] text-center lg:text-start leading-tight w-full uppercase">
              {data.title}
            </h2>
            <p className="text-[#8B8B8B] text-[15px] leading-relaxed w-full text-center lg:text-start">
              {data.description}
            </p>
          </div>

          <div className="relative rounded-2xl flex items-center justify-center">
            <img
              ref={rightContentRef}
              src={data.imageSrc}
              alt="Dental Website Illustration"
              className="object-contain w-full translate-x-full opacity-0 h-[250px] sm:h-[350px] xl:h-[350px]"
            />
          </div>
        </div> */}
        <div>
          <h2 className="text-[36px] text-center  uppercase text-primary font-primary">
            {data.heading}
          </h2>
        </div>

        {/* Cards with Lottie icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:mt-12">
          {data.boxes.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative w-[100px] h-[100px] flex items-center justify-center bg-primary rounded">
                <LottiePlayer
                  src={card.icon} // e.g. "/search_17569494_edited.json"
                  loop={true}
                  autoplay={true}
                  className="w-[60px] h-[60px]"
                  onReady={handleLottieReady(index)}
                />
              </div>

              <h2
                className={`text-[#555252] ${
                  data.height ? "lg:min-h-[70px]" : ""
                } font-bold mt-6 text-[24px] leading-tight uppercase`}
              >
                {card.title}
              </h2>
              <p className="text-[#8B8B8B] text-[15px] leading-relaxed max-w-[400px] mt-2">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default WhyEveryDental;
