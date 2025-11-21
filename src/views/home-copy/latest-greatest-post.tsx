"use client";
import { useRef, useEffect } from "react";
import Wrapper from "@/components/wrapper";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";
import { LATEST_GREATEST_POST } from "@/constant/data";
import Image from "next/image";
import Button from "@/components/button";
const LatestGreatestPost = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Re-init pagination once DOM is ready
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.pagination) {
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, []);
  return (
    <div
      className="py-28 bg-[url(/bg-dot.png)] bg-assistant"
      style={{
        backgroundImage: "url(/bg-dot.png)",
        backgroundColor: "#28797c",
      }}
    >
      <Wrapper>
        <div>
          <h2 className="text-secondary text-[40px] uppercase text-center font-primary">
            Latest and greatest post
          </h2>
          <p className="max-w-fit mx-auto border-b text-white pb-2 border-brdr uppercase">
            Latest News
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
              clickable: true,
              el: ".custom-paginations",
            }}
            speed={800}
            autoHeight={true} // dynamic height per slide
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            {LATEST_GREATEST_POST.map((item, index) => (
              <SwiperSlide key={item.heading}>
                <div className="py-[50px] px-[30px] grid gap-6 lg:gap-0 lg:grid-cols-2 text-white">
                  <div className="h-full overflow-hidden">
                    <Image
                      src={item.image}
                      width={700}
                      height={700}
                      alt={item.image}
                      className={`w-full ${
                        index === 2 ? "h-full" : "h-full"
                      } object-cover transition-all duration-500 hover:scale-110`}
                    />
                  </div>
                  <div className="lg:mx-[50px] self-center">
                    <p className="text-[15px] mb-2.5">{item.dateE}</p>
                    <h3 className="text-2xl mb-[15px] font-primary">
                      {item.heading}
                    </h3>
                    <p className="text-[15px] text-font-clr">{item.para}</p>
                    <div className="mt-[20px]">
                      <Button href="/" arrowBg="assistant" color="assistant">
                        Read Article
                      </Button>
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
            <div className="custom-paginations flex justify-center gap-2"></div>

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

export default LatestGreatestPost;
