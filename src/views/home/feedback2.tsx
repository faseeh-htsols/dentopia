"use client";
import { useEffect, useRef } from "react";
import Wrapper from "@/components/wrapper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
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

const Feedback2 = ({ bg }: { bg?: "tertiary" | "primary" | "assistant" }) => {
  // console.log("bg", bg);
  const swiperRef = useRef<SwiperType | null>(null);
  const paginationRef = useRef<HTMLDivElement>(null);

  // Ensure bullets render/update reliably after mount
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.pagination) {
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, []);

  // Stable bullet click handling for custom pagination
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
    <div
      className={`py-28 bg-[url(/bg-dot.png)] ${
        bg === "tertiary"
          ? "bg-tertiary"
          : bg === "primary"
          ? "bg-primary"
          : bg === "assistant"
          ? "bg-assistant"
          : "bg-secondary"
      }`}>
      <Wrapper>
        <div>
          <div className="grid grid-cols-1 lg:gap-0 gap-4 lg:grid-cols-[40%_60%]">
            <div className="lg:pr-24">
              <h2 className="uppercase text-[40px] text-primary font-primary">
                feedback
              </h2>
              <p className="mt-[10px] border-b uppercase border-brdr pb-[10px] text-assistant text-base">
                happy clients.
              </p>
              <p className="text-[16px] mt-[20px] text-assistant ">
                Our clients’ success speaks for itself. From ambitious start-ups
                to established dental brands, we’re proud to deliver measurable
                results and lasting partnerships built on trust, creativity, and
                consistent growth. Here’s what our clients say about Dentopia
                Marketing.
              </p>
            </div>

            <div className="swiper-feedback-main swiper-dots-primary">
              <Swiper
                className="swiper-feedback"
                slidesPerView={1}
                modules={[Autoplay, Pagination]}
                autoplay={{
                  delay: 9000,
                  disableOnInteraction: false,
                }}
                loop={true}
                speed={800}
                autoHeight
                pagination={{
                  el: ".feedback2-dynamic-pagination",
                  type: "custom",
                  renderCustom: (swiper, current, total) => {
                    const size = 5; // always render 5 bullets, center active
                    if (total === 0) return "";
                    const bullets: string[] = [];
                    const cur0 = swiper.realIndex; // stable with loop
                    for (let i = 0; i < size; i++) {
                      const offset = i - 2; // -2,-1,0,1,2 (center at i===2)
                      let idx = (cur0 + offset + total) % total;
                      if (idx < 0) idx += total;
                      const isActiveCenter = i === 2;
                      bullets.push(
                        `<button type="button" class="swiper-pagination-bullet${
                          isActiveCenter
                            ? " swiper-pagination-bullet-active"
                            : ""
                        }" data-index="${idx}" aria-label="Go to slide ${
                          idx + 1
                        }" ${
                          isActiveCenter ? 'aria-current="true"' : ""
                        }></button>`
                      );
                    }
                    return bullets.join("");
                  },
                }}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  try {
                    const s = swiper as SwiperWithLoopAndPagination;
                    s.pagination?.render?.();
                    s.pagination?.update?.();
                  } catch {}
                }}>
                {FEEDBACK.map((item) => (
                  <SwiperSlide key={item.name}>
                    <div
                      className="py-[50px] px-[30px]"
                      style={{
                        backgroundImage: "url(/bg-dot.png)",
                        backgroundColor: "#28797c",
                      }}>
                      <p
                        className="mb-[25px] text-white"
                        dangerouslySetInnerHTML={{ __html: item.para }}></p>
                      <div className="pt-3 border-t-1 border-t-secondary flex gap-2.5 items-center">
                        <div className="">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={200}
                            height={200}
                            className="w-[100px] h-[80px] object-contain"
                            quality={100}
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
              <div className="w-full flex justify-between items-center mt-[40px]">
                {/* Prev Button */}
                <button
                  className="cursor-pointer group"
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous">
                  <div className="relative h-[45px] flex items-center after:content-[''] after:ml-[7px] after:relative after:w-[35px] lg:after:w-[55px] after:bg-primary after:h-[1px] after:transition-all after:duration-500 after:origin-right group-hover:after:w-[15px] group-hover:after:opacity-0">
                    <div className="border-r-[6px] border-r-primary ml-[11.5px] lg:ml-[19.5px] w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
                    <svg
                      className="circle w-[30px] h-[30px] lg:w-[45px] lg:h-[45px] absolute left-0 transition-all duration-500 group-hover:rotate-180"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24">
                      <g
                        className="circle-wrap"
                        fill="none"
                        strokeWidth="1"
                        strokeLinejoin="round"
                        strokeMiterlimit="10">
                        <circle
                          stroke="#28797c"
                          strokeDasharray={"1px"}
                          cx="12"
                          cy="12"
                          r="10.5"></circle>
                      </g>
                    </svg>
                  </div>
                </button>

                {/* Middle dynamic pagination container (no flex-1 so it shifts slightly on hover) */}
                <div
                  ref={paginationRef}
                  className="feedback2-dynamic-pagination self-center flex justify-center gap-1 lg:gap-2"></div>

                {/* Next Button */}
                <button
                  className="cursor-pointer group"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next">
                  <div className="relative h-[45px] flex items-center before:content-[''] before:ml-[7px] before:relative before:w-[35px] lg:before:w-[55px] before:bg-primary before:h-[1px] before:transition-all before:duration-500 before:origin-left group-hover:before:w-[15px] group-hover:before:opacity-0">
                    <div className="border-l-[6px] border-l-primary mr-[11.5px] lg:mr-[19.5px] w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
                    <svg
                      className="w-[30px] h-[30px] lg:w-[45px] lg:h-[45px] absolute right-0 transition-all duration-500 group-hover:rotate-180"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24">
                      <g
                        className="circle-wrap"
                        fill="none"
                        strokeWidth="1"
                        strokeLinejoin="round"
                        strokeMiterlimit="10">
                        <circle
                          stroke="#28797c"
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
          </div>
        </div>
      </Wrapper>

      {/* Pagination styles are defined globally in globals.css */}
    </div>
  );
};

export default Feedback2;
