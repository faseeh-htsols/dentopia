"use client";
import Wrapper from "@/components/wrapper";
import { SERVICES_TOOLKIT } from "@/constant/data";
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const CheckOurServices = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0); // Start with first image active
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const arrowInRefs = useRef<(HTMLImageElement | null)[]>([]); // For active arrows
  const arrowOutRefs = useRef<(HTMLImageElement | null)[]>([]); // For inactive arrows
  const prevIndexRef = useRef<number>(0); // Track previous active index
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const queuedIndexRef = useRef<number | null>(null);

  // Initialize all images: first visible, others positioned off-screen
  useGSAP(() => {
    imageRefs.current.forEach((img, i) => {
      if (!img) return;
      // First image visible, others positioned off-screen (alternating left/right for smoother transitions)
      gsap.set(img, { 
        xPercent: i === 0 ? 0 : (i % 2 === 0 ? 100 : -100), 
        opacity: i === 0 ? 1 : 0, // Only first image is visible, others are hidden
        zIndex: i === 0 ? 2 : 1
      });
    });
  }, []);

  // Handle image transitions when activeIndex changes
  // Smooth sliding effect similar to axtrastudios.com
  useEffect(() => {
    const prevIndex = prevIndexRef.current;
    if (prevIndex === activeIndex) return;

    const incoming = imageRefs.current[activeIndex];
    const outgoing = imageRefs.current[prevIndex];

    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }

    // Performance optimizations: use will-change for better GPU acceleration
    if (incoming) gsap.set(incoming, { willChange: 'transform' });
    if (outgoing) gsap.set(outgoing, { willChange: 'transform' });

    const tl = gsap.timeline({ 
      defaults: { ease: "power2.inOut", duration: 0.8 },
      onComplete: () => {
        // Clean up will-change after animation completes
        if (incoming) gsap.set(incoming, { willChange: 'auto' });
        if (outgoing) gsap.set(outgoing, { willChange: 'auto' });
      }
    });
    tlRef.current = tl;
    
    // Determine direction of animation (left or right)
    const direction = activeIndex > prevIndex ? -1 : 1;
    
    // Set initial positions
    if (incoming) tl.set(incoming, { xPercent: direction * -100, opacity: 1, zIndex: 2 }); // Incoming image starts with full opacity
    if (outgoing) tl.set(outgoing, { xPercent: 0, opacity: 1, zIndex: 1 }); // Outgoing image starts with full opacity

    // Animate both images simultaneously with hardware acceleration
    // Add a subtle fade-out effect to the outgoing image as it moves out
    if (outgoing) {
      tl.to(outgoing, { xPercent: direction * 100, opacity: 0.2, duration: 0.4, force3D: true }, 0); // Fade out while sliding
    }
    // Incoming image appears with a very slight delay (less than 0.1s)
    if (incoming) tl.to(incoming, { xPercent: 0, duration: 0.8, force3D: true }, 0.01); // Small delay for subtle effect

        tl.eventCallback("onComplete", () => {
      // Position outgoing image off-screen based on the direction
      if (outgoing) {
        const direction = activeIndex > prevIndex ? -1 : 1;
        gsap.set(outgoing, { xPercent: direction * 100, opacity: 0 }); // Keep opacity at 0 until needed again
      }
      prevIndexRef.current = activeIndex;
      const next = queuedIndexRef.current;
      queuedIndexRef.current = null;
      tlRef.current = null;
      if (typeof next === "number" && next !== activeIndex) {
        setActiveIndex(next);
      }
    });
  }, [activeIndex]);

  // Handle mouse enter to change the active image
  const handleMouseEnter = (index: number) => {
    setActiveIndex(index);
  };

  // GSAP mouse hover animation for the arrow (showing and hiding)
  const handleArrowHover = (index: number, show: boolean) => {
    const arrowInElement = arrowInRefs.current[index];
    const arrowOutElement = arrowOutRefs.current[index];

    // Show or hide the arrows based on hover state
    if (arrowInElement) {
      gsap.to(arrowInElement, {
        opacity: show ? 1 : 0,
        x: show ? 0 : 10,
        duration: 0.3,
      });
    }

    if (arrowOutElement) {
      gsap.to(arrowOutElement, {
        opacity: show ? 0 : 1,
        x: show ? -10 : 0,
        duration: 0.3,
      });
    }
  };

  const requestTransition = (index: number) => {
    if (tlRef.current && tlRef.current.isActive && tlRef.current.isActive()) {
      queuedIndexRef.current = index;
      return;
    }
    if (index === activeIndex || index === prevIndexRef.current) return;
    setActiveIndex(index);
  };

  const handleItemEnter = (index: number) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    // Reduced timeout for more responsive hover effect
    hoverTimeoutRef.current = setTimeout(() => {
      requestTransition(index);
    }, 50); // Faster response time for smoother experience
    
    // Immediately highlight the text without waiting for the image transition
    const items = document.querySelectorAll('.service-item');
    items.forEach((item, i) => {
      if (i === index) {
        gsap.to(item, { color: '#FFFFFF', duration: 0.3 });
      } else if (i !== activeIndex) {
        gsap.to(item, { color: '#A3A3A3', duration: 0.3 });
      }
    });
  };

  const handleItemLeave = (index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    handleArrowHover(index, false);
  };

  return (<div className="text-white">
      <Wrapper>
        <div>
          <div className="flex flex-col mb-[70px]">
            <h2 className="uppercase text-[40px] text-center font-primary text-primary">
              Your complete dental marketing toolkit
            </h2>
            <p className="w-fit text-font-clr mx-auto uppercase mt-[20px] pb-[10px] border-b border-brdr">
              Our Services
            </p>
          </div>
          <div
            className="flex flex-col lg:flex-row gap-8 items-start"
            ref={containerRef}
          >
            <div className="grid grid-cols-1">
              {SERVICES_TOOLKIT.map((item, index) => (
                <div
                  key={item.name}
                  className="flex flex-row gap-4 justify-between items-center py-4 border-b border-[#A3A3A3] group cursor-pointer"
                  onMouseEnter={() => handleItemEnter(index)} // Pass the index to handle hover
                  onMouseLeave={() => handleItemLeave(index)} // Hide arrows when mouse leaves
                  onMouseOver={() => handleArrowHover(index, true)} // Show arrows when mouse enters
                >
                  <div className={`${index === activeIndex ? 'text-white' : 'text-[#A3A3A3]'} group-hover:text-white font-primary text-2xl service-item`}>
                    0{index + 1}
                  </div>
                  <div className="w-[220px]">
                    <h3 className={`${index === activeIndex ? 'text-white' : 'text-[#A3A3A3]'} group-hover:text-white text-[27px] service-item`}>
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-[#A3A3A3] w-[390px] service-item">
                    {item.para}
                  </p>
                  {/* Arrows */}
                  <div className="relative w-[30px]">
                    {/* Arrow going in/out */}
                    <img
                      ref={(el) => {
                        arrowInRefs.current[index] = el;
                      }} // Ref for active arrow (in)
                      src="/arrow-services-active.svg"
                      className="w-[30px] h-[30px] arrow-in absolute left-0 opacity-0"
                      alt="Arrow In"
                    />
                    <img
                      ref={(el) => {
                        arrowOutRefs.current[index] = el;
                      }} // Ref for inactive arrow (out)
                      src="/arrow-services.svg"
                      className="w-[30px] h-[30px] arrow-out absolute left-0"
                      alt="Arrow Out"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grow flex flex-col justify-between">
              <div className="w-full h-[300px] relative overflow-hidden service-image-container">
                {/* All images in the DOM but only active one is visible */}
                {SERVICES_TOOLKIT.map((item, index) => (
                  <img
                    key={index}
                    ref={(el) => {
                      imageRefs.current[index] = el;
                    }}
                    src={item.image}
                    alt={item.name}
                    className="service-image absolute w-full h-full object-contain transform-gpu"
                    style={{ backfaceVisibility: 'hidden' }}
                  />
                ))}
              </div>
              <div>
                <Link
                  href={"/services"}
                  className="flex flex-col justify-center items-center w-[150px] h-[150px] border border-[#8B8B8B] rounded-full hover:border-white transition-colors"
                >
                  <span>View All Services</span>{" "}
                  <span>
                    <img
                      src="/arrow-services.svg"
                      className="w-[30px] h-[30px] -rotate-45"
                      alt=""
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default CheckOurServices;
