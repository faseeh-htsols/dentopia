"use client";
import { useRef, useEffect } from "react";
import Wrapper from "@/components/wrapper";
import React from "react";
import FooterBtn from "@/components/footer-btn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { FEEDBACK } from "@/constant/data";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";

type PaginationLike = {
  render?: () => void;
  update?: () => void;
};

type SwiperWithLoopAndPagination = SwiperType & {
  slideToLoop?: (
    index: number,
    speed?: number,
    runCallbacks?: boolean,
    internal?: boolean
  ) => void;
  pagination?: PaginationLike;
};

const PeopleAreSaying = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);

  // Re-init pagination once DOM is ready
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.pagination) {
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, []);

  // Delegate clicks on custom bullets to swiper slideToLoop for robust handling with loop
  useEffect(() => {
    const el = paginationRef.current;
    if (!el) return;
    const onClick = (e: Event) => {
      const target = (e.target as HTMLElement).closest(
        ".swiper-pagination-bullet"
      ) as HTMLElement | null;
      if (!target) return;
      const idxAttr = target.getAttribute("data-index");
      if (idxAttr == null) return;
      const idx = parseInt(idxAttr, 10);
      const swiper = swiperRef.current as SwiperWithLoopAndPagination | null;
      if (!Number.isNaN(idx) && swiper) {
        if (typeof swiper.slideToLoop === "function") swiper.slideToLoop(idx);
        else if (typeof swiper.slideTo === "function") swiper.slideTo(idx);
      }
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="py-[40px] bg-secondary md:py-[60px]">
      <Wrapper>
        <div className="flex flex-col sm:flex-row justify-between mb-[30px] sm:mb-[40px] md:mb-[60px]">
          <div>
            <p className="tracking-[2px] sm:tracking-[3px] uppercase text-assistant text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-primary before:left-0 before:rounded-full">
              <span>testimonials</span>
            </p>
            <h2 className="text-[28px] sm:text-[32px] md:text-[40px] text-primary uppercase tracking-[1px] sm:tracking-[2px]">
              What People{" "}
              <strong className="text-primary">
                are <br className="hidden sm:block" /> Saying
              </strong>
            </h2>
          </div>
          <div className="mt-4 sm:mt-0">
            <FooterBtn href="/contact" hoverColor="secondary" gap>
              get started now
            </FooterBtn>
          </div>
        </div>
        <div className="swiper-feedback-main">
          <Swiper
            className="swiper-feedback"
            slidesPerView={1}
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            spaceBetween={20}
            loop={true}
            pagination={{
              el: ".custom-pagination",
              type: "custom",
              // render 5 bullets centered on active (circular when loop=true)
              renderCustom: (swiper, current, total) => {
                if (!total) return "";
                const size = total <= 5 ? total : 5;
                const offsets =
                  total <= 5
                    ? Array.from({ length: size }, (_, i) => i)
                    : [-2, -1, 0, 1, 2];
                const cur0 = swiper.realIndex;
                const bullets: string[] = [];
                for (let i = 0; i < size; i++) {
                  const off = offsets[i];
                  const idx = total <= 5 ? off : (cur0 + off + total) % total;
                  const isActiveCenter = total <= 5 ? idx === cur0 : i === 2;
                  bullets.push(
                    `<button type="button" class="swiper-pagination-bullet${
                      isActiveCenter ? " swiper-pagination-bullet-active" : ""
                    }" data-index="${idx}" aria-label="Go to slide ${
                      idx + 1
                    }" ${isActiveCenter ? 'aria-current="true"' : ""}></button>`
                  );
                }
                return bullets.join("");
              },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              // re-render/update custom pagination so active center shifts
              const s = swiper as SwiperWithLoopAndPagination;
              s.pagination?.render?.();
              s.pagination?.update?.();
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
            }}
          >
            {FEEDBACK.map((item) => (
              <SwiperSlide key={item.name}>
                <div
                  className="py-[30px] sm:py-[40px] md:py-[50px] px-[20px] sm:px-[25px] md:px-[30px] border border-brdr"
                  style={{
                    backgroundImage: "url(/bg-dot.png)",
                    backgroundColor: "#28797c",
                  }}
                >
                  <p className="mb-[15px] sm:mb-[20px] md:mb-[25px] text-white text-sm sm:text-base">
                    {item.para}
                  </p>
                  <div className="pt-[15px] sm:pt-[20px] border-t-1 border-t-brdr flex gap-2 sm:gap-2.5 items-center">
                    <div>
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] object-contain rounded-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-tertiary">
                        {item.name}
                      </h3>
                      <p className="text-font-clr text-xs sm:text-sm">
                        {item.designation}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Buttons + Dots */}
          <div className="flex justify-between items-center mt-[30px]">
            {/* Prev Button */}
            <button
              className="cursor-pointer group"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <div className="relative h-[45px] flex items-center after:content-[''] after:ml-[7px] after:relative after:w-[55px] after:bg-brdr after:h-[1px] after:transition-all after:duration-500 after:origin-right group-hover:after:w-[15px] group-hover:after:opacity-0">
                <div className="border-r-[6px] border-r-white ml-[19.5px] w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
                <svg
                  className="circle w-[45px] h-[45px] absolute left-0 transition-all duration-500 group-hover:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    className="circle-wrap"
                    fill="none"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                  >
                    <circle
                      stroke="#ffffff1a"
                      strokeDasharray={"1px"}
                      cx="12"
                      cy="12"
                      r="10.5"
                    ></circle>
                  </g>
                </svg>
              </div>
            </button>

            {/* Dots in Middle */}
            <div
              ref={paginationRef}
              className="custom-pagination flex justify-center gap-2"
            ></div>

            {/* Next Button */}
            <button
              className="cursor-pointer group"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <div className="relative h-[45px] flex items-center before:content-[''] before:ml-[7px] before:relative before:w-[55px] before:bg-brdr before:h-[1px] before:transition-all before:duration-500 before:origin-left group-hover:before:w-[15px] group-hover:before:opacity-0">
                <div className="border-l-[6px] border-l-white mr-[19.5px] w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
                <svg
                  className="w-[45px] h-[45px] absolute right-0 transition-all duration-500 group-hover:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    className="circle-wrap"
                    fill="none"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                  >
                    <circle
                      stroke="#ffffff1a"
                      strokeDasharray={"1px"}
                      cx="12"
                      cy="12"
                      r="10.5"
                    ></circle>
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

export default PeopleAreSaying;
