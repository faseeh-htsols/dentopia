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

    el.innerHTML += el.innerHTML; // duplicate for seamless loop

    const loop = gsap.ticker.add(() => {
      pos.current -= speed.current;
      el.style.transform = `translateX(${pos.current}px)`;

      if (Math.abs(pos.current) >= el.scrollWidth / 2) {
        pos.current = 0;
      }
    });

    const onScroll = () => {
      const delta = window.scrollY - lastScroll.current;
      lastScroll.current = window.scrollY;
      const newSpeed = gsap.utils.clamp(0.5, 5, Math.abs(delta) * 0.3);
      speed.current = newSpeed;
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      gsap.ticker.remove(loop);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Image scroll animations (up/down)
  useGSAP(
    () => {
      const upImgs = gsap.utils.toArray(".scroll-img-up");
      const downImgs = gsap.utils.toArray(".scroll-img-down");

      upImgs.forEach((img) => {
        gsap.fromTo(
          img as HTMLElement,
          { y: 0 },
          {
            y: -80,
            ease: "none",
            scrollTrigger: {
              trigger: img as HTMLElement,
              scrub: true,
              start: "top bottom",
              end: "bottom top",
            },
          }
        );
      });

      downImgs.forEach((img) => {
        gsap.fromTo(
          img as HTMLElement,
          { y: 0 },
          {
            y: 100,
            ease: "none",
            scrollTrigger: {
              trigger: img as HTMLElement,
              scrub: true,
              start: "top bottom",
              end: "bottom top",
            },
          }
        );
      });
    },
    { scope: sectionRef } // limits to this section
  );

  return (
    <div
      className="overflow-hidden w-full relative bg-assistant"
      ref={sectionRef}
    >
      <Wrapper>
        <div className="flex py-16 lg:py-0 justify-between lg:min-h-screen">
          <div className="w-1/2 lg:w-[40%] flex items-center p-4 scroll-img-up will-change-transform">
            <img
              src={"/responsive/30.3.png"}
              alt="image"
              className="w-full h-[320px] relative block z-[99] lg:h-[550px] object-contain"
            />
          </div>
          <div className="w-1/2 lg:w-[40%] p-4 scroll-img-down will-change-transform">
            <img
              src={"/responsive/31.3.png"}
              alt="image"
              className="w-full h-[320px] relative z-10 lg:h-[550px] object-contain"
            />
          </div>
        </div>

        <div className="flex justify-center lg:min-h-screen py-16 lg:py-0 items-center">
          <div className="w-full  lg:w-[70%] md:w-[80%]  p-4 scroll-img-down will-change-transform">
            <img
              src={"/responsive/33.3.png"}
              alt="image"
              className="w-full h-[20px] relative z-10 lg:h-[550px] object-contain"
            />
          </div>
        </div>
        <div className="flex flex-wrap lg:flex-nowrap lg:min-h-screen py-16 lg:py-0 items-center">
          <div className="w-1/2 lg:w-[33.33%] p-4 scroll-img-up will-change-transform">
            <img
              src={"/responsive/34.3.png"}
              alt="image"
              className="w-full h-[320px] relative z-10 lg:h-[550px] object-contain"
            />
          </div>

          <div className="w-1/2 lg:w-[33.33%] p-4 scroll-img-down will-change-transform">
            <img
              src={"/responsive/36.3.png"}
              alt="image"
              className="w-full h-[320px] relative z-10 lg:h-[550px] object-contain"
            />
          </div>
          <div className="w-full lg:w-[33.33%] flex justify-end">
            <div className="w-full lg:w-full p-4 scroll-img-up will-change-transform">
              <img
                src={"/responsive/37.3.png"}
                alt="image"
                className="w-full h-[320px] relative z-10 lg:h-[550px] object-contain"
              />
            </div>
          </div>
        </div>
      </Wrapper>

      {/* Marquee */}
      <div
        ref={marqueeRef}
        className="flex gap-16 whitespace-nowrap will-change-transform absolute top-[50vh] z-1"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <p
            key={i}
            className="text-[200px] opacity-[0.2] px-8 font-semibold text-secondary uppercase font-primary"
          >
            Fully Responsive
          </p>
        ))}
      </div>
    </div>
  );
};

export default FullyResponsive;
