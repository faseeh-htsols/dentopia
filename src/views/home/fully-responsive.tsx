"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Wrapper from "@/components/wrapper";

gsap.registerPlugin(ScrollTrigger);

const FullyResponsive = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const speed = useRef(0.5);
  const lastScroll = useRef(0);

  // Marquee animation + scroll-based speed control
  useGSAP(() => {
    const el = marqueeRef.current;
    if (!el) return;

    // duplicate content once for seamless loop
    el.innerHTML += el.innerHTML;

    const tick = () => {
      pos.current -= speed.current;
      el.style.transform = `translateX(${pos.current}px)`;
      if (Math.abs(pos.current) >= el.scrollWidth / 2) pos.current = 0;
    };

    gsap.ticker.add(tick);

    const onScroll = () => {
      const delta = window.scrollY - lastScroll.current;
      lastScroll.current = window.scrollY;
      speed.current = gsap.utils.clamp(0.5, 5, Math.abs(delta) * 0.3);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      gsap.ticker.remove(tick); // correct cleanup
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Image scroll animations (up/down)
  useGSAP(
    () => {
      const upImgs = gsap.utils.toArray<HTMLElement>(".scroll-img-up");
      const downImgs = gsap.utils.toArray<HTMLElement>(".scroll-img-down");
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      upImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { y: 0 },
          {
            y: isMobile ? -40 : -80,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              scrub: true,
              start: "top bottom",
              end: "bottom top",
            },
          }
        );
      });

      downImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { y: 0 },
          {
            y: isMobile ? 40 : 100,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              scrub: true,
              start: "top bottom",
              end: "bottom top",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <div
      className="overflow-hidden w-full pt-4 lg:pt-14 relative isolate bg-primary"
      ref={sectionRef}
    >
      {/* Marquee sits behind content */}
      <div
        ref={marqueeRef}
        className="flex gap-16 whitespace-nowrap will-change-transform absolute inset-x-0 top-[10%] md:top-[30%] -translate-y-1/2 z-0 pointer-events-none select-none"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <p
            key={i}
            className="text-[50px] md:text-[100px] lg:text-[200px] opacity-[0.2] px-8 font-semibold text-secondary uppercase font-primary leading-none"
          >
            SOME OF OUR WORK
          </p>
        ))}
      </div>

      {/* Lift all foreground content above the marquee */}
      <div className="relative z-[2]">
        <Wrapper>
          <div className="flex py-5 md:py-16 lg:py-0 justify-between">
            <div className="w-1/2 lg:w-[40%] flex items-center p-4 scroll-img-up will-change-transform">
              <img
                src={"/baad-full-responsive.png"}
                alt="image"
                className="w-full h-[220px] md:h-[320px] relative block z-[10] lg:h-[550px] object-contain"
              />
            </div>
            <div className="w-1/2 lg:w-[40%] p-4 scroll-img-down will-change-transform">
              <img
                src={"/responsive/31.3.png"}
                alt="image"
                className="w-full h-[220px] md:h-[320px] relative z-[10] lg:h-[550px] object-contain"
              />
            </div>
          </div>

          <div className="flex justify-center md:py-16 lg:py-0 items-center">
            <div className="w-full lg:w-[70%] md:w-[80%] md:p-4 scroll-img-down will-change-transform">
              <img
                src={"/nuyu-full-responsive.png"}
                alt="image"
                className="w-full h-[250px] relative z-[10] lg:h-[550px] object-contain"
              />
            </div>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap py-5 md:py-16 lg:py-0 items-center">
            <div className="w-1/2 lg:w-[33.33%] p-4 scroll-img-up will-change-transform">
              <img
                src={"/dr-sean-full-responsive.png"}
                alt="image"
                className="w-full h-[220px] md:h-[320px] relative z-[10] lg:h-[550px] object-contain"
              />
            </div>

            <div className="w-1/2 lg:w-[33.33%] p-4 scroll-img-down will-change-transform">
              <img
                src={"/imogen-fully-responsive.png"}
                alt="image"
                className="w-full h-[220px] md:h-[320px] relative z-[10] lg:h-[550px] object-contain"
              />
            </div>

            <div className="w-full lg:w-[33.33%] flex justify-end">
              <div className="w-full pt-8 md:p-4 scroll-img-up will-change-transform">
                <img
                  src={"/responsive/37.3.png"}
                  alt="image"
                  className="w-full h-[320px] md:h-[320px] relative z-[10] lg:h-[550px] object-contain"
                />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </div>
  );
};

export default FullyResponsive;
