"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";

const Button = ({
  children,
  href,
  color,
  text,
  exchange,
  arrowBg,
}: {
  children: React.ReactNode;
  href: string;
  color?: "assistant" | "dark" | "white";
  text?: boolean;
  exchange?: boolean;
  arrowBg?: "assistant" | "dark" | "white";
}) => {
  console.log(color);
  const circleRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    gsap.to(circleRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
    });
    gsap.to(dotRef.current, {
      x: 25,
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
    });
    if (!exchange) {
      gsap.to(textRef.current, {
        x: 60, // shift text to make space for circle
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(textRef.current, {
        marginRight: "60px", // shift text to make space for circle
        duration: 0.3,
        ease: "power2.out",
      });
    }
    gsap.to(underlineRef.current, {
      scaleX: 0,
      transformOrigin: "right",
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(circleRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(dotRef.current, {
      x: 0,
      opacity: 1,
      duration: 0.3,
      ease: "power2.in",
    });
    if (!exchange) {
      gsap.to(textRef.current, {
        x: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    } else {
      gsap.to(textRef.current, {
        marginRight: "15px",
        duration: 0.3,
        ease: "power2.in",
      });
    }
    gsap.to(underlineRef.current, {
      scaleX: 1,
      transformOrigin: "left",
      duration: 0.5,
      ease: "power2.in",
    });
  };

  return (
    <Link
      href={href}
      className="relative inline-flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Expanding Circle */}
      <span
        ref={circleRef}
        className={`absolute w-[50px] h-[50px] ${
          exchange ? "right-0" : "left-0"
        } top-1/2 -translate-y-1/2 rounded-full mr-2.5 ${
          arrowBg === "assistant"
            ? "bg-assistant"
            : arrowBg === "dark"
            ? "bg-dark"
            : "bg-white"
        } flex justify-center items-center scale-0 opacity-0`}
      >
        <Image
          src={"/chevron-right-solid-full.svg"}
          width={15}
          height={15}
          alt="arrow"
          className="w-[15px] h-[15px]"
        />
      </span>

      {/* Small Dot */}
      <span
        ref={dotRef}
        className={`absolute w-[7px] h-[7px] border-[1px] border-white top-1/2 -translate-y-1/2 rounded-full ${
          exchange ? "right-0" : "left-0"
        }`}
      ></span>

      {/* Text + Underline */}
      <span
        ref={textRef}
        className={`${
          exchange ? "mr-[15px]" : "ml-[15px]"
        } tracking-[2px] uppercase text-sm relative leading-[1.2] pb-[5px] ${
          text ? "text-white" : ""
        }`}
      >
        {children}
        <span
          ref={underlineRef}
          className="absolute left-0 bottom-0 w-full h-[1px] bg-brdr"
        ></span>
      </span>
    </Link>
  );
};

export default Button;
