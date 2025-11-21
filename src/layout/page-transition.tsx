// app/components/PageTransition.tsx
"use client";

import { usePathname } from "next/navigation";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin();

export default function PageTransition({
  color = "#e4e4dd", // light card color from your tiles
}: {
  color?: string;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const pathname = usePathname();

  // initial state
  useGSAP(() => {
    const el = overlayRef.current!;
    gsap.set(el, { scaleX: 0, transformOrigin: "left center" });
  });

  // play on every route change
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    tlRef.current?.kill();

    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    tlRef.current = tl;

    tl.set(el, { transformOrigin: "left center", pointerEvents: "auto" })
      .to(el, { scaleX: 1, duration: 0.45 })
      .add(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }))
      .set(el, { transformOrigin: "right center" })
      .to(el, { scaleX: 0, duration: 0.55 })
      .set(el, { pointerEvents: "none" });

    // ✅ cleanup returns void
    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{
        background: color,
        // optional stripe vibe (subtle): comment out if you want solid
        // background: `repeating-linear-gradient(
        //   90deg, ${color} 0 18px, rgba(0,0,0,0.05) 18px 19px
        // )`,
        transform: "scaleX(0)",
      }}
    />
  );
}
