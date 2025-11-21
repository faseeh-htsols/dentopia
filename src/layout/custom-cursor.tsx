"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";

const CustomCursor = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [media, setMedia] = useState<string | null>(null);

  useGSAP(
    () => {
      const dot = ".cursor-dot";
      const outline = ".cursor-outline";
      const mediaBox = ".cursor-media";

      gsap.set([dot, outline, mediaBox], { opacity: 0, scale: 0.5 });

      const xOutline = gsap.quickTo(outline, "left", {
        duration: 0.2,
        ease: "power3",
      });
      const yOutline = gsap.quickTo(outline, "top", {
        duration: 0.2,
        ease: "power3",
      });
      const xDot = gsap.quickTo(dot, "left", { duration: 0.6, ease: "power3" });
      const yDot = gsap.quickTo(dot, "top", { duration: 0.6, ease: "power3" });
      const xMedia = gsap.quickTo(mediaBox, "left", {
        duration: 0.4,
        ease: "power3",
      });
      const yMedia = gsap.quickTo(mediaBox, "top", {
        duration: 0.4,
        ease: "power3",
      });

      let isVisible = false;
      const mouseMove = (e: MouseEvent) => {
        if (!isVisible) {
          gsap.to([dot, outline], { opacity: 1, scale: 1, duration: 0.3 });
          isVisible = true;
        }
        xOutline(e.clientX);
        yOutline(e.clientY);
        xDot(e.clientX);
        yDot(e.clientY);
        xMedia(e.clientX + 40);
        yMedia(e.clientY - 40);
      };
      document.addEventListener("mousemove", mouseMove);

      // Hover preview behavior (media)
      // document.querySelectorAll("[data-cursor-media]").forEach((el) => {
      //   el.addEventListener("mouseenter", () => {
      //     const src = (el as HTMLElement).dataset.cursorMedia!;
      //     setMedia(src);
      //     gsap.to(mediaBox, { opacity: 1, scale: 1, duration: 0.3 });
      //     gsap.to(outline, { scale: 1.5, duration: 0.3 });
      //   });
      //   el.addEventListener("mouseleave", () => {
      //     setMedia(null);
      //     gsap.to(mediaBox, { opacity: 0, scale: 0.5, duration: 0.3 });
      //     gsap.to(outline, {
      //       scale: 1,
      //       duration: 0.3,
      //       backgroundColor: "transparent",
      //     });
      //   });
      // });

      // 🔥 Hover over links (Next.js Link or <a>)
      // document.querySelectorAll("a").forEach((link) => {
      //   link.addEventListener("mouseenter", () => {
      //     gsap.to(outline, {
      //       scale: 2.3,
      //       backgroundColor: "rgba(255,255,255,0.3)",
      //       duration: 0.6,
      //       ease: "power3.out",
      //     });
      //   });
      //   link.addEventListener("mouseleave", () => {
      //     gsap.to(outline, {
      //       scale: 1,
      //       backgroundColor: "transparent",
      //       duration: 0.3,
      //       ease: "power3.out",
      //     });
      //   });
      // });

      return () => document.removeEventListener("mousemove", mouseMove);
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Outer Circle */}
      <div
        className="
          cursor-outline 
          fixed top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2 
          w-[30px] h-[30px] 
          rounded-full 
          border 
          border-primary
          pointer-events-none 
          z-[9998]
        "
      />
      {/* Inner Dot */}
      <div
        className="
          cursor-dot 
          fixed top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2 
          w-[7px] h-[7px] 
          rounded-full 
          bg-primary
          pointer-events-none 
          z-[9999]
        "
      />
    </div>
  );
};

export default CustomCursor;
