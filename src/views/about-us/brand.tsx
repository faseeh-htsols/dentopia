"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const ScrollAnimationPage = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null); // whole section
  const pos = useRef(0);
  const lastScroll = useRef(0);
  const active = useRef(false); // flag for "in view"

  const marqueeImages = [
    "/brands/112.png",
    "/brands/113.png",
    "/brands/114.png",
    "/brands/115.png",
    "/brands/116.png",
    "/brands/117.png",
    "/brands/118.png",
    "/brands/119.png",
    "/brands/120.png",
    "/brands/121.png",
    "/brands/122.png",
    "/brands/123.png",
    "/brands/124.png",
    "/brands/125.png",
  ];

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const singleRowWidth = el.scrollWidth / 2;

    const onScroll = () => {
      if (!active.current) return; // only move if in view

      const delta = window.scrollY - lastScroll.current;
      lastScroll.current = window.scrollY;

      if (delta > 0) {
        pos.current -= gsap.utils.clamp(2, 30, delta * 0.3);
      } else if (delta < 0) {
        pos.current += gsap.utils.clamp(2, 30, Math.abs(delta) * 0.3);
      }

      if (pos.current <= -singleRowWidth) {
        pos.current += singleRowWidth;
      } else if (pos.current >= singleRowWidth) {
        pos.current -= singleRowWidth;
      }

      el.style.transform = `translateX(${pos.current}px)`;
    };

    // Watch when section enters viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          active.current = entry.isIntersecting;
        });
      },
      { threshold: 0.2 } // start moving when 20% visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <div ref={sectionRef} className="overflow-hidden w-full relative">
      {/* Black background strip */}
      <div className="w-full bg-primary bg-[url(/bg-dot.png)]  my-1 md:my-2 overflow-hidden">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap will-change-transform"
        >
          <div className="flex gap-12">
            {marqueeImages.map((src, i) => (
              <img
                key={`row1-${i}`}
                src={src}
                alt={`Brand ${i + 1}`}
                className="w-auto h-[160px] object-contain inline-block "
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollAnimationPage;
