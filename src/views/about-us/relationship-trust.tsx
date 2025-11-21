"use client";
import { useRef, useEffect, useState } from "react";
import Wrapper from "@/components/wrapper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { FEEDBACK } from "@/constant/data";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";

const RelationshipTrust = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const total = FEEDBACK.length;

  useEffect(() => {
    // initialize active index if swiper already available
    if (swiperRef.current) {
      setActiveIndex(swiperRef.current.realIndex ?? 0);
    }
  }, []);

  const onSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex ?? 0);
  };

  // compute up to 5 visible bullets centered on activeIndex (circular when loop enabled)
  const computeVisible = () => {
    if (total <= 5) return Array.from({ length: total }, (_, i) => i);
    // offsets to center active bullet
    const offsets = [-2, -1, 0, 1, 2];
    return offsets.map((off) => {
      const idx = (activeIndex + off + total) % total;
      return idx;
    });
  };

  const visible = computeVisible();

  return (
    <div className="py-10 bg-[url(/bg-dot.png)] bg-assistant">
      <Wrapper>
        {/* Heading */}
        <h2 className="uppercase text-[36px] text-secondary font-primary ">
          RELATIONSHIPS <span className="font-bold">based on TRUST.</span>
        </h2>

        {/* Swiper Section under heading */}
        <div className="swiper-feedback-main mt-12">
          <Swiper
            className="swiper-feedback"
            slidesPerView={1}
            spaceBetween={16}
            autoHeight
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
            }}
            modules={[Autoplay]}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={true}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveIndex(swiper.realIndex ?? 0);
            }}
            onSlideChange={onSlideChange}>
            {FEEDBACK.map((item) => (
              <SwiperSlide key={item.name}>
                <div
                  className="py-[50px] px-[30px]"
                  style={{
                    backgroundImage: "url(/bg-dot.png)",
                    backgroundColor: "#28797c",
                  }}>
                  <p className="mb-[25px] text-lg text-white">{item.para}</p>
                  <div className="pt-[20px] border-t-1 border-t-brdr flex gap-2.5 items-center">
                    <div>
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="w-[60px] h-[60px] object-contain rounded-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.name}
                      </h3>
                      <p className="text-font-clr text-base">
                        {item.designation}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Buttons + Dots */}
          <div className="flex justify-between items-center mt-[20px]">
            {/* Prev Button */}
            <button
              className="cursor-pointer group"
              onClick={() => swiperRef.current?.slidePrev()}>
              <div className="relative h-[45px] flex items-center after:content-[''] after:ml-[7px] after:relative after:w-[55px] after:bg-brdr after:h-[1px] after:transition-all after:duration-500 after:origin-right group-hover:after:w-[15px] group-hover:after:opacity-0">
                <div className="border-r-[6px] border-r-white ml-[19.5px] w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
                <svg
                  className="circle w-[45px] h-[45px] absolute left-0 transition-all duration-500 group-hover:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24">
                  <g
                    className="circle-wrap"
                    fill="none"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    strokeMiterlimit="10">
                    <circle
                      stroke="#ffffff1a"
                      strokeDasharray={"1px"}
                      cx="12"
                      cy="12"
                      r="10.5"></circle>
                  </g>
                </svg>
              </div>
            </button>

            {/* Dynamic Dots (only up to 5 visible, centered) */}
            <div className="custom-pagination flex justify-center gap-2">
              <div className="pagination-window">
                {visible.map((idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={idx}
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => swiperRef.current?.slideToLoop(idx)}
                      className={`bullet ${isActive ? "active" : ""}`}>
                      <span className="sr-only">{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Next Button */}
            <button
              className="cursor-pointer group"
              onClick={() => swiperRef.current?.slideNext()}>
              <div className="relative h-[45px] flex items-center before:content-[''] before:ml-[7px] before:relative before:w-[55px] before:bg-brdr before:h-[1px] before:transition-all before:duration-500 before:origin-left group-hover:before:w-[15px] group-hover:before:opacity-0">
                <div className="border-l-[6px] border-l-white mr-[19.5px] w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
                <svg
                  className="w-[45px] h-[45px] absolute right-0 transition-all duration-500 group-hover:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24">
                  <g
                    className="circle-wrap"
                    fill="none"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    strokeMiterlimit="10">
                    <circle
                      stroke="#ffffff1a"
                      strokeDasharray={"1px"}
                      cx="12"
                      cy="12"
                      r="10.5"></circle>
                  </g>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default RelationshipTrust;
