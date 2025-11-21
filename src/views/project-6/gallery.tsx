"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Wrapper from "@/components/wrapper";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECT_6 } from "@/constant/data";
import Lightbox from "./lightbox";

gsap.registerPlugin(ScrollTrigger);

type ItemProps = {
  src: string;
  caption?: string;
  heightClass?: string;
  className?: string;
};

const ParallaxItem = (
  {
    src,
    caption,
    heightClass = "h-[80vh]",
    className,
    onClick,
    hoverFollow = false,
    hoverMax = 14,
    hoverProximity = 50,
  }:
    ItemProps & {
      onClick?: () => void;
      hoverFollow?: boolean;
      hoverMax?: number; // max px offset for subtle move
      hoverProximity?: number; // px around the element to still react
    }
) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      // Parallax on scroll using yPercent so we can add pixel hover offsets
      gsap.fromTo(
        imgRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: boxRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: boxRef }
  );

  // Subtle hover-follow movement of the whole box (not the image)
  useEffect(() => {
    if (!hoverFollow) return;
    const box = boxRef.current;
    if (!box) return;

    const precise = window.matchMedia?.("(pointer: fine)")?.matches ?? true;
    if (!precise) return;

    const setX = gsap.quickTo(box, "x", { duration: 0.35, ease: "power3.out" });
    const setY = gsap.quickTo(box, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = box.getBoundingClientRect();
      const ex = hoverProximity;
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
        gsap.to(box, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
        return;
      }

      // normalize around element center
      const cx = e.clientX - (rect.left + rect.width / 2);
      const cy = e.clientY - (rect.top + rect.height / 2);
      const nx = Math.max(-1, Math.min(1, cx / (rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, cy / (rect.height / 2)));

      // keep it subtle
      const max = hoverMax || 12;
      setX(nx * max);
      setY(ny * max);
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, [hoverFollow, hoverMax, hoverProximity]);

  return (
    <div
      ref={boxRef}
      className={`relative overflow-hidden ${heightClass} ${className || ""} ${onClick ? "cursor-zoom-in" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={caption || "project image"}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {caption && (
        <div className="absolute bottom-4 left-0 bg-gradient-to-r from-white/30 to-black text-white px-3 py-1 text-xs tracking-[2px]">
          {caption}
        </div>
      )}
    </div>
  );
};

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const items2to6 = useMemo(
    () => [
      { src: "/22.2.jpg", caption: "Caption #2" },
      { src: "/33.33.jpg", caption: "Caption #3" },
      { src: "/44.4.jpg", caption: "Caption #4" },
      { src: "/55.5.jpg", caption: "Cgoesaption #5" },
      { src: "/66.6.jpg", caption: "Caption #6" },
    ],
    []
  );

  // Wave removed from gallery; moved to NextProject

  return (
    <div className="space-y-12">
      {/* Caption #1 + Quote together */}
      <div className="px-5 lg:px-10 xl:px-14 2xl:px-24">
        <ParallaxItem src="/about-us/about-gif.gif" caption="Caption #1" heightClass="h-[80vh]" />
      </div>
      <div className="py-12">
        <Wrapper>
          <div className="text-center max-w-[750px] mx-auto">
            <p className="text-font-clr text-2xl">{PROJECT_6.quote}</p>
            
          </div>
        </Wrapper>
      </div>

      {/* Pair: #2 and #3 */}
      <div className="py-12">
        <Wrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <ParallaxItem
              src={items2to6[0].src}
              caption={items2to6[0].caption}
              heightClass="h-[60vh]"
              hoverFollow
              hoverMax={12}
              hoverProximity={70}
              onClick={() => {
                setLightboxIndex(0);
                setLightboxOpen(true);
              }}
            />
            <ParallaxItem
              src={items2to6[1].src}
              caption={items2to6[1].caption}
              heightClass="h-[70vh]"
              hoverFollow
              hoverMax={12}
              hoverProximity={70}
              onClick={() => {
                setLightboxIndex(1);
                setLightboxOpen(true);
              }}
            />
          </div>
        </Wrapper>
      </div>

      {/* Single wide: #4 */}
      <div className="px-5 lg:px-10 xl:px-14 2xl:px-24">
        <ParallaxItem
          src={items2to6[2].src}
          caption={items2to6[2].caption}
          heightClass="h-[75vh]"
          onClick={() => {
            setLightboxIndex(2);
            setLightboxOpen(true);
          }}
        />
      </div>

      {/* Pair: #5 and #6 */}
      <div className="py-12">
        <Wrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <ParallaxItem
              src={items2to6[3].src}
              caption={items2to6[3].caption}
              heightClass="h-[70vh]"
              hoverFollow
              hoverMax={12}
              hoverProximity={70}
              onClick={() => {
                setLightboxIndex(3);
                setLightboxOpen(true);
              }}
            />
            <ParallaxItem
              src={items2to6[4].src}
              caption={items2to6[4].caption}
              heightClass="h-[60vh]"
              hoverFollow
              hoverMax={12}
              hoverProximity={70}
              onClick={() => {
                setLightboxIndex(4);
                setLightboxOpen(true);
              }}
            />
          </div>

        </Wrapper>
        <div className="py-12">
          <Wrapper>
            <div className="text-center max-w-[750px] mx-auto">
              <p className="text-font-clr text-2xl">{PROJECT_6.quote}</p>
              <h5 className="text-primary font-semibold text-2xl mt-6">Richard Price</h5>
            </div>
          </Wrapper>
        </div>
      </div>

      {/* Assistant wave moved to NextProject top */}

      {/* Lightbox overlay */}
      <Lightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={items2to6}
        startIndex={lightboxIndex}
      />
    </div>
  );
};

export default Gallery;
