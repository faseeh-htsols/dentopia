"use client";
import Wrapper from "@/components/wrapper";
import { SERVICES_TOOLKIT } from "@/constant/data";
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import FooterBtn from "@/components/footer-btn";

const CheckOurServices2 = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const arrowInRefs = useRef<(HTMLImageElement | null)[]>([]);
  const arrowOutRefs = useRef<(HTMLImageElement | null)[]>([]);
  const prevIndexRef = useRef<number>(0);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const queuedIndexRef = useRef<number | null>(null);
  const servicesBtnRef = useRef<HTMLAnchorElement | null>(null);
  const servicesInnerRef = useRef<HTMLDivElement | null>(null);
  const servicesOverlayRef = useRef<HTMLDivElement | null>(null);
  const servicesOverlayTweenRef = useRef<gsap.core.Tween | null>(null);

  // Init: show first image, hide others
  useGSAP(() => {
    imageRefs.current.forEach((img, i) => {
      if (!img) return;
      gsap.set(img, {
        xPercent: i === 0 ? 0 : -110,
        yPercent: 0,
        opacity: i === 0 ? 1 : 0,
        zIndex: i === 0 ? 2 : 1,
      });
    });
  }, []);

  useEffect(() => {
    const prevIndex = prevIndexRef.current;
    if (prevIndex === activeIndex) return;

    const incoming = imageRefs.current[activeIndex];
    const outgoing = imageRefs.current[prevIndex];

    // Kill previous timeline
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }

    const tl = gsap.timeline({
      defaults: { duration: 0.3, ease: "power3.inOut" },
    });
    tlRef.current = tl;

    // Fixed directions: outgoing -> right, incoming <- left
    if (incoming)
      tl.set(incoming, { xPercent: -110, yPercent: 0, opacity: 0, zIndex: 2 });
    if (outgoing)
      tl.set(outgoing, { xPercent: 0, yPercent: 0, opacity: 1, zIndex: 1 });

    // Simultaneous crossfade + slide (outgoing has a very small fade)
    if (outgoing)
      tl.to(outgoing, { xPercent: 0, opacity: 0.2, force3D: true }, 0);
    if (incoming)
      tl.to(incoming, { xPercent: 0, opacity: 1, force3D: true }, 0);

    tl.eventCallback("onComplete", () => {
      if (outgoing)
        gsap.set(outgoing, { xPercent: 110, yPercent: 0, opacity: 0 });
      prevIndexRef.current = activeIndex;
      const next = queuedIndexRef.current;
      queuedIndexRef.current = null;
      tlRef.current = null;
      if (typeof next === "number" && next !== activeIndex)
        setActiveIndex(next);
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

  // Arrow hover visuals (same as v1)
  const handleArrowHover = (index: number, show: boolean) => {
    const arrowInElement = arrowInRefs.current[index];
    const arrowOutElement = arrowOutRefs.current[index];
    if (arrowInElement)
      gsap.to(arrowInElement, {
        opacity: show ? 1 : 0,
        x: show ? 0 : 10,
        duration: 0.1,
      });
    if (arrowOutElement)
      gsap.to(arrowOutElement, {
        opacity: show ? 0 : 1,
        x: show ? -10 : 0,
        duration: 0.1,
      });
  };

  // Subtle mouse-follow on the circular "View All Services" button
  useEffect(() => {
    const btn = servicesBtnRef.current;
    if (!btn) return;

    const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
    if (!precise) return;

    const inner = servicesInnerRef.current;
    const setOuterX = gsap.quickTo(btn, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const setOuterY = gsap.quickTo(btn, "y", {
      duration: 0.35,
      ease: "power3.out",
    });
    const setInnerX = inner
      ? gsap.quickTo(inner, "x", { duration: 0.35, ease: "power3.out" })
      : null;
    const setInnerY = inner
      ? gsap.quickTo(inner, "y", { duration: 0.35, ease: "power3.out" })
      : null;

    const hoverMax = 14; // px max for circle
    const innerFactor = 0.4; // inner moves 40% in opposite dir
    const proximity = 70; // px area around

    const onMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const ex = proximity;
      const rx = rect.left - ex;
      const ry = rect.top - ex;
      const rw = rect.width + ex * 2;
      const rh = rect.height + ex * 2;

      const inside =
        e.clientX >= rx &&
        e.clientX <= rx + rw &&
        e.clientY >= ry &&
        e.clientY <= ry + rh;

      if (!inside) {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
        if (inner)
          gsap.to(inner, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
        return;
      }

      const cx = e.clientX - (rect.left + rect.width / 2);
      const cy = e.clientY - (rect.top + rect.height / 2);
      const nx = Math.max(-1, Math.min(1, cx / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, cy / (rect.height / 2)));

      const ox = nx * hoverMax;
      const oy = ny * hoverMax;
      setOuterX(ox);
      setOuterY(oy);

      if (setInnerX && setInnerY) {
        setInnerX(-ox * innerFactor);
        setInnerY(-oy * innerFactor);
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  // Direction-aware radial fill overlay on the circular CTA
  useEffect(() => {
    const btn = servicesBtnRef.current;
    const overlay = servicesOverlayRef.current;
    if (!btn || !overlay) return;

    const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
    if (!precise) return;

    const killTween = () => {
      if (servicesOverlayTweenRef.current) {
        servicesOverlayTweenRef.current.kill();
        servicesOverlayTweenRef.current = null;
      }
    };

    const maxRadiusFrom = (x: number, y: number, rect: DOMRect) => {
      const dx1 = x,
        dy1 = y;
      const dx2 = rect.width - x,
        dy2 = y;
      const dx3 = x,
        dy3 = rect.height - y;
      const dx4 = rect.width - x,
        dy4 = rect.height - y;
      return Math.max(
        Math.hypot(dx1, dy1),
        Math.hypot(dx2, dy2),
        Math.hypot(dx3, dy3),
        Math.hypot(dx4, dy4)
      );
    };

    const setCenter = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xp = (x / rect.width) * 100;
      const yp = (y / rect.height) * 100;
      overlay.style.setProperty("--mx", `${xp}%`);
      overlay.style.setProperty("--my", `${yp}%`);
      return { x, y, rect };
    };

    const onEnter = (e: PointerEvent) => {
      const { x, y, rect } = setCenter(e);
      const r = maxRadiusFrom(x, y, rect);
      killTween();
      gsap.set(overlay, { css: { "--rad": `0px` } });
      servicesOverlayTweenRef.current = gsap.to(overlay, {
        duration: 0.85,
        ease: "power2.out",
        css: { "--rad": `${Math.ceil(r)}px` },
      });
    };

    const onLeave = (e: PointerEvent) => {
      setCenter(e);
      killTween();
      servicesOverlayTweenRef.current = gsap.to(overlay, {
        duration: 0.35,
        ease: "power2.in",
        css: { "--rad": `0px` },
      });
    };

    btn.addEventListener("pointerenter", onEnter);
    btn.addEventListener("pointerleave", onLeave);

    return () => {
      btn.removeEventListener("pointerenter", onEnter);
      btn.removeEventListener("pointerleave", onLeave);
      killTween();
    };
  }, []);

  return (
    <div className="text-white py-5 lg:py-16 bg-primary">
      <Wrapper>
        <div>
          <div className="flex flex-col  lg:mb-[70px]">
            <div className="flex justify-center lg:block">
              <p className="w-fit  text-secondary  uppercase  pb-[10px] border p-3 rounded-full border-secondary">
                Our Services
              </p>
            </div>
            <h2 className="uppercase text-center lg:text-left text-[36px] mt-[20px] font-primary font-bold text-secondary border-b border-sectext-secondary pb-5">
              Your complete dental marketing toolkit
            </h2>
          </div>
          <div
            className="flex flex-col lg:flex-row lg:gap-8 lg:items-start"
            ref={containerRef}
          >
            <div className="grid grid-cols-1">
              {SERVICES_TOOLKIT.map((item, index) => (
                <div
                  key={item.name}
                  className="flex flex-col lg:flex-row gap-4 lg:justify-between lg:items-center py-4 border-b border-sectext-secondary group cursor-pointer"
                  onMouseEnter={() => handleItemEnter(index)}
                  onMouseLeave={() => handleItemLeave(index)}
                  onMouseOver={() => handleArrowHover(index, true)}
                >
                  <div
                    className={`lg:text-left text-center ${
                      index === activeIndex ? "text-white" : "text-secondary"
                    } group-hover:text-white font-primary text-2xl`}
                  >
                    0{index + 1}
                  </div>
                  <div className="lg:w-[220px]">
                    <h3
                      className={`lg:text-left text-center ${
                        index === activeIndex ? "text-white" : "text-secondary"
                      } group-hover:text-white text-[27px]`}
                    >
                      {item.name}
                    </h3>
                  </div>
                  <p
                    className={`lg:text-left text-center ${
                      index === activeIndex ? "text-white" : "text-secondary"
                    } lg:w-[390px]`}
                  >
                    {item.para}
                  </p>
                  <div className="relative w-[30px] lg:block hidden">
                    <img
                      ref={(el) => {
                        arrowInRefs.current[index] = el;
                      }}
                      src="/arrow-services-active.svg"
                      className="w-[30px] h-[30px] arrow-in absolute left-0 opacity-0"
                      alt="Arrow In"
                    />
                    <img
                      ref={(el) => {
                        arrowOutRefs.current[index] = el;
                      }}
                      src="/arrow-services.svg"
                      className="w-[30px] h-[30px] arrow-out absolute left-0"
                      alt="Arrow Out"
                    />
                  </div>
                  <div className="block lg:hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-[200px] object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grow flex lg:flex-col lg:items-center lg:sticky lg:top-[110px] justify-center">
              <div className="w-full h-[380px] relative hidden lg:block overflow-hidden">
                {SERVICES_TOOLKIT.map((item, index) => (
                  <img
                    key={index}
                    ref={(el) => {
                      imageRefs.current[index] = el;
                    }}
                    src={item.image}
                    alt={item.name}
                    className="service-image absolute w-full h-full object-contain "
                  />
                ))}
              </div>
              <div></div>
              <div className="mt-10 lg:mt-5 w-full flex justify-center">
                <FooterBtn
                  href={"/services"}
                  bg="tertiary"
                  color="tertiary"
                  hoverColor="primary"
                  gap
                >
                  View All Services
                </FooterBtn>
                <Link
                  href={"/services"}
                  ref={servicesBtnRef}
                  className="relative hidden overflow-hidden  flex-col justify-center items-center w-[150px] h-[150px] border border-[#8B8B8B] rounded-full hover:border-white transition-colors will-change-transform group"
                >
                  <div
                    ref={servicesOverlayRef}
                    className="absolute inset-0 rounded-full bg-tertiary pointer-events-none"
                    style={{
                      clipPath:
                        "circle(var(--rad, 0px) at var(--mx, 50%) var(--my, 50%))",
                      willChange: "clip-path",
                    }}
                  />
                  <div
                    ref={servicesInnerRef}
                    className="flex flex-col items-center will-change-transform relative z-[1]"
                  >
                    <span>View All Services</span>
                    <span className="mt-1 inline-flex text-secondary group-hover:text-white transition-colors duration-200">
                      <svg
                        viewBox="0 0 32 32"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        className="w-[30px] h-[30px] -rotate-45"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <g id="arrow_right-2" data-name="arrow right">
                          <g id="_Group_">
                            <path d="m20.08 26.83a1 1 0 0 1 -.7-.29 1 1 0 0 1 0-1.41l9.29-9.3-9.29-9.29a1 1 0 0 1 1.41-1.41l10 10a1 1 0 0 1 0 1.41l-10 10a1 1 0 0 1 -.71.29z" />
                          </g>
                          <g id="_Group_2">
                            <path d="m30 17h-28a1 1 0 0 1 0-2h28a1 1 0 0 1 0 2z" />
                          </g>
                        </g>
                      </svg>
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default CheckOurServices2;
