"use client";
import { useRef, useEffect } from "react";
import Wrapper from "@/components/wrapper";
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

const Feedback = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Re-init pagination once DOM is ready
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.pagination) {
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, []);

  // Handle click on our custom-rendered bullets (keep Swiper styles)
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".custom-pagination");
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
    <div className="py-28 bg-[url(/bg-dot.png)] bg-assistant">
      <Wrapper>
        <div>
          <div className="grid grid-cols-1 lg:gap-0 gap-4 lg:grid-cols-[40%_60%]">
            <div className="lg:pr-24">
              <h2 className="uppercase text-[40px] text-primary font-primary">
                feedback
              </h2>
              <p className="mt-[10px] border-b uppercase border-brdr pb-[10px]  text-font-clr text-base">
                happy clients.
              </p>
              <p className="text-[15px] mt-[20px] text-font-clr font-bold">
                We help our customers to follow these evolutions by limiting the
                constraining aspect. This.
              </p>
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
                loop={true}
                pagination={{
                  el: ".custom-pagination",
                  type: "custom",
                  renderCustom: (swiper, current, total) => {
                    const size = 5; // Always show 5 bullets
                    if (total === 0) return "";

                    const bullets = [];
                    const cur0 = swiper.realIndex; // Use realIndex for loop mode

                    for (let i = 0; i < size; i++) {
                      const offset = i - 2; // -2, -1, 0, 1, 2 (0 is center)
                      let idx = (cur0 + offset + total) % total;
                      if (idx < 0) idx += total;

                      const isActive = i === 2; // Middle bullet is always active
                      bullets.push(
                        `<span class="swiper-pagination-bullet${
                          isActive ? " swiper-pagination-bullet-active" : ""
                        }" data-index="${idx}"></span>`
                      );
                    }

                    return bullets.join("");
                  },
                }}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  // ensure custom pagination updates on navigation
                  try {
                    const s = swiper as SwiperWithLoopAndPagination;
                    s.pagination?.render?.();
                    s.pagination?.update?.();
                  } catch {}
                }}
              >
                {FEEDBACK.map((item) => (
                  <SwiperSlide key={item.name}>
                    <div
                      className="py-[50px] px-[30px]"
                      style={{
                        backgroundImage: "url(/bg-dot.png)",
                        backgroundColor: "#131313",
                      }}
                    >
                      <p className="mb-[25px] text-white">{item.para}</p>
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
                          <h3 className="text-base font-bold text-white">
                            {item.name}
                          </h3>
                          <p className="text-font-clr text-sm">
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
                  <div className="relative h-[45px] w-[140px] flex items-center after:content-[''] after:ml-[7px] after:relative after:w-[55px] after:bg-brdr after:h-[1px] after:transition-all after:duration-500 after:origin-right group-hover:after:w-[15px] group-hover:after:opacity-0">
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
                <div className="custom-pagination flex justify-center gap-2"></div>

                {/* Next Button */}
                <button
                  className="cursor-pointer group"
                  onClick={() => swiperRef.current?.slideNext()}
                >
                  <div className="relative h-[45px] w-[140px] flex items-center justify-end before:content-[''] before:ml-[7px] before:relative before:w-[55px] before:bg-brdr before:h-[1px] before:transition-all before:duration-500 before:origin-left group-hover:before:w-[15px] group-hover:before:opacity-0">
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
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Feedback;
