"use client";
import Wrapper from "@/components/wrapper";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const lists = [
  {
    title: "Logo & Brand Design",
    url: "/what-we-do/logo-brand-design",
  },
  {
    title: "Print Marketing & Merchandising",
    url: "/what-we-do/print-marketing-merchandising",
  },
  {
    title: "Social Media Marketing",
    url: "/what-we-do/social-media-marketing",
  },
  {
    title: "Website Development",
    url: "/what-we-do/website-development",
  },
  {
    title: "Photography & Videography",
    url: "/what-we-do/photography-videography",
  },
];

const LetCheckOurServices = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgGifRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      if (!bgGifRef.current) return;

      // Scale-in animation when in view
      gsap.fromTo(
        bgGifRef.current,
        { scale: 1.2 }, // start zoomed in
        {
          scale: 1, // settle back to normal
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Parallax effect
      gsap.fromTo(
        bgGifRef.current,
        { y: "-10%" }, // move slightly up
        {
          y: "10%", // move slightly down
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
      className="relative min-h-[80vh] lg:min-h-[100vh] flex overflow-hidden"
      ref={containerRef}>
      {/* Background GIF wrapper */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Image
          src="/about-us/about-us-gif.png"
          alt="Animated background"
          fill
          className="object-cover w-full h-full"
          ref={bgGifRef} // ✅ Animate this GIF
          quality={100}
        />
      </div>
      <div className="flex justify-end relative w-full items-center">
        <div className="w-full md:w-[70%] lg:w-[60%] px-5 sm:px-8 md:px-12 lg:px-[100px]">
          <div className="bg-[url(/bg-dot.png)] bg-tertiary py-[80px] px-[40px]">
            <h2 className="text-primary mb-4 text-[36px]  leading-tight">
              Who We Are
            </h2>
            <p>
              Dentopia is a specialist dental marketing agency built for one
              purpose — to help practices grow with clarity, confidence, and
              creativity. We blend deep industry knowledge with modern marketing
              expertise to deliver strategies that genuinely move the needle.
              From high-impact websites to patient-driving campaigns, we exist
              to support dentists in building brands that stand out and succeed.
            </p>
            {/* <div className="grid grid-cols-1  sm:grid-cols-2 gap-2 sm:gap-3">
              {lists.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-row top-align gap-3 justify-start"
                >
                  <div className="w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] md:w-[13px] md:h-[13px] bg-transparent border-1 border-white rounded-full flex-shrink-0"></div>
                  {item.url ? (
                    <Link
                      href={item.url}
                      className="text-assistant text-[17px] hover:text-primary transition-colors"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <p className="text-assistant text-[15px]">{item.title}</p>
                  )}
                </div>
              ))}
            </div> */}

            {/* Animated Service Card */}
            {/* <div className="border-1 border-primary rounded-[7px] p-[16px] sm:p-[20px] flex items-center mt-8 sm:mt-10 ">
              <img src="/web-development.svg" alt="" className="mr-4 sm:mr-6" />
              <div className="flex flex-col items-start">
                <h3 className="text-[18px] sm:text-[20px] md:text-[22px] tracking-[2px] mb-[10px] uppercase font-semibold text-assistant text-left w-full">
                  Best Practices from Industry Experts
                </h3>
                <p className="text-assistant text-[19px] text-left w-full">
                  We’ve designed a culture that allows our stewards to
                  assimilate with our clients and bring.
                </p>
              </div>
            </div>
            <div className="border-1 border-primary rounded-[7px] p-[16px] sm:p-[20px] flex items-center mt-8 sm:mt-10 ">
              <img src="/web-development.svg" alt="" className="mr-4 sm:mr-6" />
              <div className="flex flex-col items-start">
                <h3 className="text-[18px] sm:text-[20px] md:text-[22px] tracking-[2px] mb-[10px] uppercase font-semibold text-assistant text-left w-full">
                  Best Practices from Industry Experts
                </h3>
                <p className="text-assistant text-[19px] text-left w-full">
                  We’ve designed a culture that allows our stewards to
                  assimilate with our clients and bring.
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LetCheckOurServices;
