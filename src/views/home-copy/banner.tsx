"use client";
import Container from "@/components/container";
import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
  const container = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      // Reveal main panel
      gsap.to(mainRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.8,
        ease: "power3.out",
      });

      // Parallax background image
      gsap.fromTo(
        imageRef.current,
        { y: "-20%" },
        {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Contact-style fade + move up on scroll
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top top",
          end: "40% top", // same feel as contact banner
          scrub: true,
        },
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="bg-assistant">
      <Container className="py-10 min-h-screen flex">
        <div
          ref={mainRef}
          className="p-6 relative bg-[url(/bg-jpg)] bg-cover h-[calc(100vh_-_100px)] mt-[50px] flex items-center"
          style={{ clipPath: "inset(100% 0 0 0)" }}
        >
          <img
            ref={imageRef}
            src="/bg-hero.jpg"
            alt="image"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div ref={contentRef} className="flex flex-col gap-8 relative">
            <h1 className="font-primary text-primary uppercase text-[33px] md:text-[62px] lg:text-[74px] xl:text-[90px] leading-[1.1] font-bold">
              Smile Marketing{" "}
              <span className="text-white">
                <b>and</b> Consultancy
              </span>
            </h1>
            <p className="text-[15px] md:text-base text-font-clr max-w-[670px]">
              Helping dental practices thrive with expert marketing strategies
              that grow your business, attract more patients, and keep you and
              your patients smiling.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Banner;
