"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Wrapper from "@/components/wrapper";
import SplitType from "split-type";
import { IWhyDentopia } from "@/types";
gsap.registerPlugin(ScrollTrigger);

interface Card {
  id: number;
  img: string;
  badge: string;
  description: string;
}

interface WhyDentopia {
  title: string;
  description: string;
  bgImage: string;
  cardData: Card[];
}

interface WhyDentopiaProps {
  data: WhyDentopia;
}

const WhyDentopia = ({ data }: { data: IWhyDentopia }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const paraRef = useRef<HTMLParagraphElement | null>(null);
  useGSAP(
    () => {
      const titleSplit = new SplitType(headingRef.current!, { types: "chars" });
      const paraSplit = new SplitType(paraRef.current!, { types: "words" });

      gsap.from(titleSplit.chars, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        stagger: 0.05,
        ease: "power3.out",
        duration: 1,
      });

      gsap.from(paraSplit.words, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "bottom 55%",
          toggleActions: "play none none reverse",
          // scrub: true,
        },
        opacity: 0,
        stagger: 0.03,
        ease: "power3.out",
        duration: 0.8,
      });
      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        // Determine direction
        let xFrom = 0;
        let yFrom = 0;

        if (i % 3 === 0) {
          // Left column
          xFrom = -150;
        } else if (i % 3 === 1) {
          // Middle column
          yFrom = 150;
        } else {
          // Right column
          xFrom = 150;
        }

        gsap.fromTo(
          card,
          { opacity: 0, x: xFrom, y: yFrom },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
              // onEnter: () => {
              //   if (i === cardsRef.current.length - 1) {
              //     gsap.delayedCall(0.2, () => ScrollTrigger.refresh());
              //   }
              // },
            },
          }
        );
      });
      // return () => {
      //   titleSplit.revert();
      //   paraSplit.revert();
      // };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      // style={{
      //   backgroundImage: `url(${data.bgImage})`,
      // }}
      className={`relative overflow-hidden bg-no-repeat bg-center bg-cover py-10`}
    >
      <Wrapper>
        <div className="flex flex-col justify-center items-center gap-6 w-full">
          <h2
            className="text-white font-bold text-[36px] leading-tight uppercase"
            ref={headingRef}
          >
            {data.title}
          </h2>
          <p
            ref={paraRef}
            className="text-white text-center text-[19px] leading-relaxed lg:max-w-[90%] lg:mx-auto"
            dangerouslySetInnerHTML={{ __html: data.description }}
          ></p>
        </div>

        <div>
          {data.cardData && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full mt-12">
              {data.cardData.map((card, index) => (
                <div
                  key={card.id}
                  ref={(el) => {
                    if (el) cardsRef.current[index] = el;
                  }}
                  className="relative flex flex-col  text-center gap-5 bg-[#EEEBE5] px-8 py-4"
                >
                  <div className="relative w-[260px] mx-auto h-[260px] flex items-center justify-center">
                    <Image
                      src={card.img}
                      alt={card.description}
                      width={500}
                      height={500}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <p className="text-black text-[15px] mx-auto leading-relaxed max-w-[300px]">
                    {card.description}
                  </p>

                  <div className="relative flex items-center justify-center">
                    <Image
                      src={card.badge}
                      alt="Badge"
                      width={1000}
                      height={1000}
                      className="w-[80%] xl:w-[75%] h-[170px] object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Wrapper>
    </div>
  );
};

export default WhyDentopia;
