"use client";
import Wrapper from "@/components/wrapper";
import { SERVICES_TOOLKIT } from "@/constant/data";
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

const CheckOurServices3 = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const arrowInRefs = useRef<(HTMLImageElement | null)[]>([]);
  const arrowOutRefs = useRef<(HTMLImageElement | null)[]>([]);
  const prevIndexRef = useRef<number>(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const queuedIndexRef = useRef<number | null>(null);

  // Init: first image fully revealed; others hidden using clip-path inset like YearsWorking
  useGSAP(() => {
    imageRefs.current.forEach((img, i) => {
      if (!img) return;
      gsap.set(img, {
        clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
        opacity: i === 0 ? 1 : 0,
        zIndex: i === 0 ? 2 : 1,
      });
    });
  }, []);

  // Transition: wipe reveal using clip-path (incoming reveals left->right, outgoing hides right->left)
  useEffect(() => {
    const prevIndex = prevIndexRef.current;
    if (prevIndex === activeIndex) return;

    const incoming = imageRefs.current[activeIndex];
    const outgoing = imageRefs.current[prevIndex];

    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }

    const tl = gsap.timeline({ defaults: { duration: 0.6, ease: "power3.inOut" } });
    tlRef.current = tl;

    if (incoming) tl.set(incoming, { clipPath: "inset(0% 100% 0% 0%)", opacity: 1, zIndex: 2 });
    if (outgoing) tl.set(outgoing, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, zIndex: 1 });

    // Spontaneous crossfade + wipe: outgoing right->left, incoming left->right
    const inDur = gsap.utils.random(0.9, 0.75);
    const outDur = gsap.utils.random(0.9, 0.75);
    if (outgoing) tl.to(outgoing, { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.0, duration: outDur, force3D: true }, 0);
    if (incoming) tl.to(incoming, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: inDur, force3D: true }, 0);

    tl.eventCallback("onComplete", () => {
      if (outgoing) gsap.set(outgoing, { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 });
      prevIndexRef.current = activeIndex;
      const next = queuedIndexRef.current;
      queuedIndexRef.current = null;
      tlRef.current = null;
      if (typeof next === "number" && next !== activeIndex) setActiveIndex(next);
    });
  }, [activeIndex]);

  // Hover debounce + queue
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
    hoverTimeoutRef.current = setTimeout(() => requestTransition(index), 90);
  };

  const handleItemLeave = (index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    handleArrowHover(index, false);
  };

  // Arrow hover visuals (same as others)
  const handleArrowHover = (index: number, show: boolean) => {
    const arrowInElement = arrowInRefs.current[index];
    const arrowOutElement = arrowOutRefs.current[index];
    if (arrowInElement) gsap.to(arrowInElement, { opacity: show ? 1 : 0, x: show ? 0 : 10, duration: 0.3 });
    if (arrowOutElement) gsap.to(arrowOutElement, { opacity: show ? 0 : 1, x: show ? -10 : 0, duration: 0.3 });
  };

  return (
    <div className="text-white">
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
          <div className="flex flex-col lg:flex-row gap-8 items-start" ref={containerRef}>
            <div className="grid grid-cols-1">
              {SERVICES_TOOLKIT.map((item, index) => (
                <div
                  key={item.name}
                  className="flex flex-row gap-4 justify-between items-center py-4 border-b border-[#A3A3A3] group cursor-pointer"
                  onMouseEnter={() => handleItemEnter(index)}
                  onMouseLeave={() => handleItemLeave(index)}
                  onMouseOver={() => handleArrowHover(index, true)}
                >
                  <div className={`${index === activeIndex ? 'text-white' : 'text-[#A3A3A3]'} group-hover:text-white font-primary text-2xl`}>
                    0{index + 1}
                  </div>
                  <div className="w-[220px]">
                    <h3 className={`${index === activeIndex ? 'text-white' : 'text-[#A3A3A3]'} group-hover:text-white text-[27px]`}>
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-[#A3A3A3] w-[390px]">{item.para}</p>
                  <div className="relative w-[30px]">
                    <img
                      ref={(el) => { arrowInRefs.current[index] = el; }}
                      src="/arrow-services-active.svg"
                      className="w-[30px] h-[30px] arrow-in absolute left-0 opacity-0"
                      alt="Arrow In"
                    />
                    <img
                      ref={(el) => { arrowOutRefs.current[index] = el; }}
                      src="/arrow-services.svg"
                      className="w-[30px] h-[30px] arrow-out absolute left-0"
                      alt="Arrow Out"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grow flex flex-col justify-between">
              <div className="w-full h-[300px] relative overflow-hidden">
                {SERVICES_TOOLKIT.map((item, index) => (
                  <img
                    key={index}
                    ref={(el) => { imageRefs.current[index] = el; }}
                    src={item.image}
                    alt={item.name}
                    className="service-image absolute w-full h-full object-contain"
                  />
                ))}
              </div>
              <div>
                <Link href={"/services"} className="flex flex-col justify-center items-center w-[150px] h-[150px] border border-[#8B8B8B] rounded-full hover:border-white transition-colors">
                  <span>View All Services</span>{" "}
                  <span>
                    <img src="/arrow-services.svg" className="w-[30px] h-[30px] -rotate-45" alt="" />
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

export default CheckOurServices3;
