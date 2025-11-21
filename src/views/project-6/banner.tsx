"use client";

import React, { useEffect, useRef } from "react";
import Wrapper from "@/components/wrapper";
import Button from "@/components/button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const visitRef = useRef<HTMLAnchorElement | null>(null);
  const visitInnerRef = useRef<HTMLDivElement | null>(null);
  const visitOverlayRef = useRef<HTMLDivElement | null>(null);
  const visitOverlayTweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        imageRef.current,
        { y: "-10%" },
        {
          y: "10%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Fade and move up the content similar to contact page
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "40% top",
          scrub: true,
        },
      });
    },
    { scope: containerRef }
  );

  // Subtle mouse-follow on the circular "Visit Site" button
  useEffect(() => {
    const btn = visitRef.current;
    if (!btn) return;

    // Respect coarse pointers (touch) – only enable on precise pointers
    const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
    if (!precise) return;

    const inner = visitInnerRef.current;

    // Circle movement (outer)
    const setOuterX = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
    const setOuterY = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

    // Inner content movement (text+arrow) – smaller and opposite to reduce net motion
    const setInnerX = inner ? gsap.quickTo(inner, "x", { duration: 0.35, ease: "power3.out" }) : null;
    const setInnerY = inner ? gsap.quickTo(inner, "y", { duration: 0.35, ease: "power3.out" }) : null;

    const hoverMax = 14; // max px offset for the circle
    const innerFactor = 0.4; // inner moves 40% of the circle in opposite dir
    const proximity = 70; // px around the element to still react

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
        if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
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

      // Move inner in opposite direction to reduce the net motion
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

  // Direction-aware radial fill overlay for the Visit Site CTA (dark variant)
  useEffect(() => {
    const btn = visitRef.current;
    const overlay = visitOverlayRef.current;
    if (!btn || !overlay) return;

    const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
    if (!precise) return;

    const killTween = () => {
      if (visitOverlayTweenRef.current) {
        visitOverlayTweenRef.current.kill();
        visitOverlayTweenRef.current = null;
      }
    };

    const maxRadiusFrom = (x: number, y: number, rect: DOMRect) => {
      const dx1 = x, dy1 = y;
      const dx2 = rect.width - x, dy2 = y;
      const dx3 = x, dy3 = rect.height - y;
      const dx4 = rect.width - x, dy4 = rect.height - y;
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
      visitOverlayTweenRef.current = gsap.to(overlay, {
        duration: 0.45,
        ease: "power2.out",
        css: { "--rad": `${Math.ceil(r)}px` },
      });
    };

    const onLeave = (e: PointerEvent) => {
      setCenter(e);
      killTween();
      visitOverlayTweenRef.current = gsap.to(overlay, {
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
    <div
      className="pt-[180px] relative"
      ref={containerRef}
      style={{
        backgroundColor: "#000",
        backgroundImage: "url(/single-project/lines.png)",
        backgroundPosition: "bottom right",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Wrapper>
        <div className="relative h-[70vh] min-h-[520px] overflow-hidden mb-16">
          <img
            ref={imageRef}
            src="/portfolio/1.jpg"
            alt="HEADPHONES hero"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent" />

          <div className="absolute bottom-8 left-0 right-0" ref={contentRef}>
            <div className="flex items-center justify-between">
              <div className="ml-5">
                <div className="text-sm tracking-[4px] uppercase text-font-clr mb-3">
                  Production
                </div>
                <h1 className="text-[42px] md:text-[64px] lg:text-[84px] leading-[1.05] uppercase font-primary tracking-[2px] font-bold">
                  <span className="text-primary">HEADPHONES</span>
                  
                </h1>
              </div>
              <div className="mt-6 w-full flex justify-end">
                <Link
                  href={"/"}
                  ref={visitRef}
                  className="relative overflow-hidden flex justify-center items-center w-[150px] h-[150px] bg-transparent border rounded-full will-change-transform group"
                >
                  {/* radial dark overlay */}
                  <div
                    ref={visitOverlayRef}
                    className="absolute inset-0 rounded-full bg-primary pointer-events-none"
                    style={{ clipPath: "circle(var(--rad, 0px) at var(--mx, 50%) var(--my, 50%))", willChange: "clip-path" }}
                  />
                  <div ref={visitInnerRef} className="flex items-center will-change-transform relative z-[1]">
                    <span className="text-white">Visit Site</span>
                    <span className="ml-3 inline-flex text-[#A3A3A3] group-hover:text-white transition-colors duration-200">
                      <svg
                        viewBox="0 0 32 32"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        className="w-[20px] h-[20px] -rotate-45"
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

export default Banner;
