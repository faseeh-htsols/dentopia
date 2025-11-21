"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Wrapper from "@/components/wrapper";

gsap.registerPlugin(ScrollTrigger);

interface Card {
  id: number;
  icon: string;
  badge: string;
  title: string;
  description: string;
}

interface HowWorks {
  title: string;
  para: string;
  description: string;
  height?: boolean;
  bgImage: string;
  cardData: Card[];
}
type SpinVars = React.CSSProperties & {
  ["--rb-fill"]?: string;
  ["--rb-size"]?: string;
  ["--rb-arc"]?: string;
};
interface HowWorksProps {
  data: HowWorks;
}

const HowItWorks: React.FC<HowWorksProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const upperDiv = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  useGSAP(
    () => {
      gsap.to(upperDiv.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 100%",
          end: "bottom 60%",
          // markers: true,
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      });
      cardsRef.current.forEach((card, i) => {
        gsap.to(card, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
            // markers: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      style={{
        backgroundImage: `url(${data.bgImage})`,
      }}
      className={`relative overflow-hidden bg-no-repeat bg-center bg-cover py-10`}
    >
      <Wrapper>
        <div
          className="flex flex-col justify-center items-center gap-6 w-full translate-y-100 opacity-5"
          ref={upperDiv}
        >
          <p className="text-white font-bold text-[15px] leading-tight">
            {data.para}
          </p>
          <h2 className="text-white font-bold text-[36px] leading-tight uppercase text-center lg:text-start">
            {data.title}
          </h2>
          <p className="text-white text-[19px] leading-relaxed text-center lg:text-start">
            {data.description}
          </p>
        </div>

        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
            {data.cardData.map((card, index) => (
              <div
                key={card.id}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="relative opacity-0 translate-y-100 flex flex-col md:items-start md:text-start items-center text-center"
              >
                <div className="relative">
                  <div
                    className="grid place-items-center w-[90px] h-[90px] rounded-[8px] spin-border spin-ring"
                    style={
                      {
                        ["--rb-fill"]: "var(--color-primary)",
                        ["--rb-size"]: "2px",
                        ["--rb-arc"]: "90deg",
                      } as SpinVars
                    }
                  >
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={40}
                      height={40}
                      className="relative z-[1] w-[40px] h-[40px]"
                    />
                  </div>

                  <div className="absolute -top-2 -right-4 bg-white py-2 px-4 rounded-2xl z-[2]">
                    <Image
                      src={card.badge}
                      alt="Badge"
                      width={15}
                      height={15}
                      className="object-contain w-[15px] h-[15px]"
                    />
                  </div>
                </div>

                <h3
                  className={`text-white font-semibold mt-6 text-[24px]  leading-tight ${
                    data.height ? "lg:min-h-[61px]" : ""
                  }`}
                >
                  {card.title}
                </h3>
                <p className="text-white text-[15px] font-normal leading-relaxed max-w-[400px] mt-2">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default HowItWorks;
