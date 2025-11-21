"use client";
import LottiePlayer from "@/components/lottie-player";
import Wrapper from "@/components/wrapper";
import { INSIDE_YOUR_FREE_REPORT } from "@/constant/data";
import React, { useRef } from "react";
import type { AnimationItem } from "lottie-web";
gsap.registerPlugin(ScrollTrigger);
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const InsideReport = () => {
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const lottieRefs = useRef<(AnimationItem | null)[]>([]);
  const readyCount = useRef(0);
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
    <div className="bg-secondary py-10">
      <Wrapper>
        <h2 className="text-center text-primary text-[40px] font-semibold mb-5">
          WHAT&apos;S INSIDE YOUR FREE REPORT
        </h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {INSIDE_YOUR_FREE_REPORT.map((item, index) => (
            <div
              key={item.name}
              className={`flex items-center gap-4 ${
                index % 2 === 0 ? "flex-row-reverse" : ""
              }`}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
            >
              <div
                className={` w-[70px] flex justify-center items-center h-[70px] shrink-0 self-center  rounded-lg ${
                  item.bg === "primary" ? "bg-primary" : "bg-tertiary"
                }`}
              >
                <LottiePlayer
                  src={item.image} // e.g. "/search_17569494_edited.json"
                  loop={true}
                  autoplay={true}
                  className="w-[60px] h-[60px]"
                  onReady={handleLottieReady(index)}
                />
                {/* <img
                  src={item.imageitem.image}
                  className="w-[49px] h-[50px]"
                  alt={`${item.name} icon`}
                /> */}
              </div>
              <div>
                <h3
                  className={`text-[20px] font-semibold mb-2 text-primary ${
                    index % 2 === 0 ? "text-right" : ""
                  }`}
                >
                  {item.name}
                </h3>
                <p className={`${index % 2 === 0 ? "text-right" : ""}`}>
                  {item.para}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default InsideReport;
