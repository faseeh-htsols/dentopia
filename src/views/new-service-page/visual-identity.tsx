"use client";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
import Button from "@/components/button";
import FooterBtn from "@/components/footer-btn";
gsap.registerPlugin(ScrollTrigger);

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
        className="relative lg:py-[120px] flex-col flex lg:flex-row items-center  w-[calc(100%-((100vw-1200px)/2)+(50px/2)+(15px/2))] lg:pr-[50px] max-w-full lg:h-[80vh]"
        ref={containerRef}
      >
        <div
          className="lg:absolute lg:top-0 lg:left-0 lg:w-[70%] lg:h-full lg:min-h-[80vh] lg:px-0 h-[450px] overflow-hidden"
          ref={imageContainer}
        >
          <img
            src="/visual-identity-home-5.webp"
            alt=""
            style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
            ref={imageRef}
            className="w-full h-full object-cover"
          />
          <div className="pl-2 absolute lg:top-1/2 flex justify-center lg:block w-full lg:w-fit transform top-[75px]  lg:-translate-y-1/2 ">
            <img
              src="/responsive/33.3.png"
              alt=""
              // style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
              // ref={imageRef}
              className="w-[80%] h-[300px] lg:h-[80vh] object-contain relative object-center"
            />
          </div>
        </div>
        <div className="lg:w-[40%] ml-auto z-10 relative py-[30px] md:py-[40px] md:px-[40px] px-[25px] bg-[url(/bg-dot.png)] bg-tertiary text-white">
          <h2 className="text-[36px] text-center lg:text-left uppercase text-primary font-primary">
            Why Every Dental Practice Needs a Website
          </h2>
          <p className="text-center lg:text-left mt-[20px] text-[19px] text-primary">
            In today’s digital world, a strong online presence isn’t optional —
            it’s how patients find, compare, and choose their dentist. Without a
            professional, easy-to-navigate website, even the best clinics risk
            being overlooked. A great dental website builds credibility,
            showcases your expertise, and makes it effortless for patients to
            get in touch or book an appointment. It’s your 24/7 receptionist,
            treatment showcase, and marketing engine — all in one place.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VisualIdentity;
