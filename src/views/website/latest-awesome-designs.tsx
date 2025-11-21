"use client";
import Wrapper from "@/components/wrapper";
import { useEffect, useRef } from "react";
import FooterBtn from "@/components/footer-btn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";
import { OUR_LATEST_AWESOME_DESIGNS } from "@/constant/data";
import Button from "@/components/button";
const LatestAwesomeDesigns = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  // Re-init pagination once DOM is ready
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.pagination) {
      swiperRef.current.pagination.render();
      swiperRef.current.pagination.update();
    }
  }, []);
  return (
    <div className="py-[60px] md:py-[90px] lg:py-[120px] bg-[url(/bg-dot.png)] bg-assistant">
      <Wrapper>
        <div className="flex flex-col sm:flex-row justify-between mb-[30px] sm:mb-[40px] md:mb-[60px]">
          <div>
            <p className="tracking-[2px] sm:tracking-[3px] uppercase text-font-clr text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-primary before:left-0 before:rounded-full">
              <span>our work</span>
            </p>
            <h2 className="text-[28px] sm:text-[32px] md:text-[40px] text-primary uppercase tracking-[1px] sm:tracking-[2px]">
              Our latest <br className="hidden sm:block" />
              <strong className="text-primary">AWESOME DESIGNS</strong>
            </h2>
          </div>
          <div className="self-start sm:self-end mt-4 sm:mt-0">
            <FooterBtn
              href="/services"
              bg="primary"
              color="secondary"
              hoverColor="secondary"
              gap
            >
              VIEW ALL SERVICES
            </FooterBtn>
          </div>
        </div>
      </Wrapper>
      <div className="swiper-feedback-main w-full md:w-[calc(100%-((100vw-1200px)/2)+(50px/2)+(15px/2))] pl-[20px] sm:pl-[30px] md:pl-[50px] ml-auto">
        <Swiper
          className="swiper-feedback"
          slidesPerView={1.1}
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={15}
          pagination={{
            clickable: true,
            el: ".js-latest-awesome-pagination",
          }}
          speed={800}
          autoHeight={true}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 2.3,
              spaceBetween: 30,
            },
          }}
        >
          {OUR_LATEST_AWESOME_DESIGNS.map((item, index) => (
            <SwiperSlide key={item.name}>
              <div>
                <div className="max-h-[80vh] h-[250px] sm:h-[300px] md:h-[350px]">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover"
                    alt={item.name}
                  />
                </div>
                <div className="pt-[15px] sm:pt-[20px] text-white">
                  <p className="mb-[5px] sm:mb-[10px] text-xs sm:text-sm md:text-[15px] tracking-[1px] sm:tracking-[2px]">
                    {item.upper}
                  </p>
                  <h3 className="mb-[10px] sm:mb-[15px] md:mb-[20px] font-medium font-primary tracking-[1px] sm:tracking-[2px] text-[16px] sm:text-[18px] md:text-[22px] uppercase text-primary">
                    {item.name}
                  </h3>
                  <div className="h-[50px] sm:h-[60px]">
                    <Button arrowBg="dark" href={item.href}>
                      View Case
                    </Button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Buttons + Dots */}
        <div className="flex justify-between items-center mt-[20px] sm:mt-[25px] md:mt-[30px] px-[20px] sm:px-[30px] md:px-[50px]">
          {/* Prev Button */}
          <button
            className="cursor-pointer group"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <div className="relative h-[35px] sm:h-[40px] md:h-[45px] flex items-center after:content-[''] after:ml-[5px] sm:after:ml-[7px] after:relative after:w-[35px] sm:after:w-[45px] md:after:w-[55px] after:bg-brdr after:h-[1px] after:transition-all after:duration-500 after:origin-right group-hover:after:w-[15px] group-hover:after:opacity-0">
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
          <div className="custom-paginations js-latest-awesome-pagination flex justify-center gap-2"></div>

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
    </div>
  );
};

export default LatestAwesomeDesigns;
