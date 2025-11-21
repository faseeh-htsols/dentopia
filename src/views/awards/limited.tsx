"use client";
import HeadingTwo from "@/components/headingtwo";
import Image from "next/image";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Wrapper from "@/components/wrapper";

gsap.registerPlugin(ScrollTrigger);

const LIMITED_FEATURES = [
  {
    icon: "/website-package.svg",
    alt: "Offer icon",
    text: "20% off our website design packages",
  },
  {
    icon: "/dental-patients.svg",
    alt: "Dental patients icon",
    text: "Built specifically for dental patients and workflows",
  },
  {
    icon: "/fast-responsive.svg",
    alt: "Speed icon",
    text: "Fast, mobile-responsive, SEO-ready and compliance-conscious",
  },
  {
    icon: "/consultations.svg",
    alt: "Conversion icon",
    text: "Designed to turn clicks into consultations",
  },
];

function Limited() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const imageDivRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".limited-feature");
      if (!items.length) return;

      items.forEach((item) => {
        // initial hidden state for each pill
        // gsap.set(item, {
        //   clipPath: "inset(0% 100% 0% 0%)",
        //   opacity: 0,
        // });

        gsap.from(item, {
          clipPath: "inset(0% 100% 0% 0%)",
          opacity: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 95%", // 👈 when pill’s top hits near bottom of viewport
            // no 'end' needed for non-scrub tween
            toggleActions: "play none none none", // 👈 run once, no reverse
            // once: true, // 👈 extra safety: only fire once
            // markers: true,
          },
        });
      });
      if (!headingRef.current) return;

      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      // 2️⃣ Split text based on condition
      const split = new SplitType(headingRef.current, {
        types: isMobile ? "words" : "chars",
      });
      // 3️⃣ Choose targets conditionally
      const targets = isMobile ? split.words : split.chars;

      // 2️⃣ Animate characters on scroll
      gsap.from(targets, {
        opacity: 0,
        y: 40,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
          // markers: true, // ✅ markers now visible
        },
      });
      gsap.from(imageDivRef.current, {
        clipPath: "inset(0 0 0 100%)",
        scrollTrigger: {
          trigger: imageDivRef.current,
          start: "top 100%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
          // markers: true, // ✅ markers now visible
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className='py-10 bg-[url("/awards-limited.png")] bg-cover bg-center'
    >
      <Wrapper>
        <div className="text-center">
          <div ref={headingRef}>
            <HeadingTwo className="text-white mb-4">
              Limited-Time Offer:
            </HeadingTwo>
          </div>
          <p className="text-secondary text-2xl lg:text-[35px] font-semibold">
            20% Off All Website Packages
          </p>
          <p className="text-white text-2xl mb-4">
            For a limited time, new website projects with Dentopia will receive:
          </p>
        </div>
        <div className="flex flex-col lg:flex-row justify-center gap-10 py-4">
          <div className="lg:w-1/2 w-full flex flex-col justify-between gap-4 ">
            {LIMITED_FEATURES.map((item) => (
              <div
                key={item.text}
                className="limited-feature flex items-center gap-1 lg:gap-4 rounded-full border border-secondary bg-white/30 "
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary shrink-0">
                  <Image
                    src={item.icon}
                    alt={item.alt}
                    width={40}
                    height={40}
                    className="w-[40px] h-[40px]"
                  />
                </div>
                <p className="text-white text-left text-lg lg:text-xl">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <div className="lg:w-1/2 w-full" ref={imageDivRef}>
            <Image
              src={"/limited-nuyu.png"}
              width={500}
              height={500}
              alt="nuyu limited"
              className="w-full h-[250px] lg:h-[300px] object-contain"
            />
          </div>
        </div>
        <p className="text-center text-white font-primary font-bold text-2xl lg:text-3xl pt-0 lg:pt-10">
          Offer valid for projects confirmed before 10th Jan 2026.
        </p>
      </Wrapper>
    </div>
  );
}

export default Limited;
