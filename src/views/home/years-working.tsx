"use client";
import Container from "@/components/container";
import FooterBtn from "@/components/footer-btn";
import Wrapper from "@/components/wrapper";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
const YearsWorking = () => {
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

      // Step 1: Reveal (inset → full)
      tl.to(
        imageRef.current,
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.out" } // reveal fully
      );

      // Step 2: Scale (zoom out after reveal)
      tl.to(
        imageRef.current,
        { scale: 1, duration: 0.3, ease: "power3.out" },
        "-=0.3" // overlap a bit for smoothness
      );
    },
    { scope: containerRef }
  );

  return (
    <div className="py-5 lg:py-10 text-white bg-secondary" ref={containerRef}>
      <Wrapper>
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="pt-0 lg:pt-[60px] pb-4 lg:pb-[60px] lg:pr-[30px] flex flex-col justify-center">
            <h2 className="text-[36px] text-primary font-primary font-medium uppercase">
              OVER A DECADE OF DENTAL MARKETING EXPERTISE
            </h2>
            <h3 className="text-lg font-medium mt-3 font-primary uppercase tracking-[2px] text-assistant">
              YOUR PARTNER IN PRACTICE GROWTH & PATIENT SMILES
            </h3>
            <p className="text-[18px] mt-3 text-assistant">
              Dentopia Marketing began with one goal, to help dental practices
              connect with more patients and stand out for all the right
              reasons. Today, we’re proud to be a trusted partner for dental
              practices and dental services organisations internationally,
              combining creativity, strategy, and real industry expertise to
              deliver results that make a lasting difference.
            </p>
            {/* <div className="mt-5 flex flex-col gap-[5px]">
              <h3 className="text-[22px] font-medium tracking-[2px] font-primary w-fit relative pr-6 after:content-[''] after:absolute after:top-1/2 after:right-0 after:w-3 after:h-3 after:-translate-y-1/2 after:bg-white">
                SALVADOR DALI
              </h3>
              <p className="text-[15px] font-bold text-font-clr">
                Digital Artisit
              </p>
            </div> */}
            <div className="mt-3 flex jutify-center">
              <FooterBtn
                href="/services"
                color="primary"
                hoverColor="secondary"
                bg="primary"
                gap
              >
                Discover More
              </FooterBtn>
            </div>
          </div>
          <div className="pb-[30px] ps-[60px] relative">
            <div
              className="relative rounded-3xl overflow-hidden h-[500px]"
              ref={imageContainer}
            >
              <div className="absolute bg-black inset-0 h-full w-full "></div>
              <img
                src="/decade-home2.png"
                className="w-full h-full object-cover relative"
                style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
                ref={imageRef}
                alt=""
              />
            </div>
            <div className="absolute -top-[20px] left-0 w-[145px] p-2 bg-primary rounded-lg">
              {/* <img
                src="/about-6.jpg"
                className="w-full h-full object-cover rounded-[7px]"
                alt=""
              /> */}
              <div className="border border-white border-dotted rounded-lg p-4">
                <p className="text-4xl font-bold text-center">10+</p>
                <p className="text-center text-lg font-medium leading-6">
                  Years of Experience{""}
                </p>
              </div>
            </div>
            <div className="left-[25px] min-w-[190px] absolute w-[230px] h-[150px] bottom-0">
              <img
                src="/decade-home-absolute2.png"
                className="w-full h-full object-cover rounded-[7px]"
                alt=""
              />
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default YearsWorking;
