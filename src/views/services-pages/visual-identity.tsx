"use client";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
import Button from "@/components/button";
import FooterBtn from "@/components/footer-btn";
import { IWhyService } from "@/types";
gsap.registerPlugin(ScrollTrigger);

const VisualIdentity = ({ data }: { data: IWhyService }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageContainer = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: imageContainer.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Step 1: Reveal (inset - full)
      tl.to(imageRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1,
        ease: "power3.out",
      });

      // Step 2: Scale (zoom out after reveal)
      tl.to(
        imageRef.current,
        { scale: 1, duration: 0.5, ease: "power3.out" },
        "-=0.3"
      );
      // Step 3: Parallax effect (on scroll)
      gsap.fromTo(
        imageRef.current,
        { y: "-20%" },
        {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: imageContainer.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef }
  );
  return (
    <div className="bg-secondary">
      <div></div>
      <div
        className="relative lg:py-[120px] flex-col flex lg:flex-row items-center  w-[calc(100%-((100vw-1200px)/2)+(50px/2)+(15px/2))] lg:pr-[50px] max-w-full lg:h-full lg:min-h-[80vh] "
        ref={containerRef}
      >
        <div
          className="lg:absolute relative lg:top-0 lg:left-0 lg:w-[70%] lg:h-full lg:min-h-[80vh] lg:px-0 h-[450px] overflow-hidden"
          ref={imageContainer}
        >
          <img
            src={data.bgImage}
            alt="bg-image"
            style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
            ref={imageRef}
            className="w-full h-full object-cover"
          />
          <div className="lg:pl-2 absolute top-1/2 flex lg:justify-end lg:block w-full lg:w-[80%] transform   -translate-y-1/2 ">
            <img
              src={data.image}
              alt={data.heading}
              // style={{ clipPath: "inset(0% 0% 0% 100%)", scale: "1.4" }}
              // ref={imageRef}
              className="w-[90%] ml-0 h-[300px] lg:h-[300px] lg:h-[80vh] object-contain object-center relative object-center"
            />
          </div>
        </div>
        <div className="lg:w-[40%] ml-auto z-10 relative py-[30px] md:py-[40px] md:px-[40px] px-[25px] bg-[url(/bg-dot.png)] bg-tertiary text-white">
          <h2 className="text-[36px] text-center lg:text-left uppercase text-primary font-primary">
            {data.heading}
          </h2>
          <p
            className="text-center lg:text-left mt-[20px] text-[19px] text-primary"
            dangerouslySetInnerHTML={{ __html: data.paras }}
          />
          {data.headingTwo && (
            <h3 className="text-primary mt-3 text-lg font-bold">
              {data.headingTwo}
            </h3>
          )}
          {data.lists && (
            <ul className="mt-2 flex flex-col gap-1">
              {data.lists.map((list, index) => (
                <li
                  key={index}
                  dangerouslySetInnerHTML={{ __html: list }}
                  className="text-primary"
                ></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisualIdentity;
