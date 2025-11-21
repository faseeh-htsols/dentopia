"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Wrapper from "@/components/wrapper";
import React from "react";
import Image from "next/image";

const slides = [
  {
    image: "/single-project/item_01.jpg",
    heading: "What is Lorem Ipsum?",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book...",
  },
  {
    image: "/single-project/item_02.jpg",
    heading: "What is Lorem Ipsum?",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
  },
  {
    image: "/single-project/item_03.jpg",
    heading: "What is Lorem Ipsum?",
    para: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
  },
];

export type BannerSlide = (typeof slides)[number];

export type BannerData = {
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  heading: string;
  slides: BannerSlide[];
  client?: string;
  date?: string;
  project?: string;
  descriptionTop: string;
  descriptionBottom: string;
};

type BannerProps = {
  data?: BannerData;
};

const Banner: React.FC<BannerProps> = ({ data }) => {
  const activeHeading = data?.heading;
  const activeSlides = data?.slides ?? slides;

  return (
    <div
      className="pt-[140px] relative"
      style={{
        backgroundColor: "#000",
        backgroundImage: "url(/single-project/lines.png)",
        backgroundPosition: "bottom right",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Wrapper>
        <div>
          <h1 className="text-[40px] lg:text-[60px] text-center text-primary uppercase font-primary tracking-[2px] font-medium mb-[20px]">
            {activeHeading}
          </h1>
        </div>
        <div className="swiper-single-project">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            navigation
            className="mySwiper"
          >
            {activeSlides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                    } items-center`}
                >
                  <div className="lg:w-1/2 shrink-0">
                    <Image
                      src={slide.image}
                      width={1200}
                      className="w-full h-[400px] lg:h-[600px] object-cover"
                      height={1200}
                      alt={slide.heading}
                      quality={100}
                    />
                  </div>
                  <div
                    className={`bg-tertiary relative ${index % 2 === 0 ? "lg:-mr-[50px]" : "lg:-ml-[50px] "
                      } lg:w-[calc(50%+50px)] p-6 lg:h-[calc(100%-40px)]`}
                  >
                    <h2 className="font-primary text-3xl mb-4 text-primary">
                      {slide.heading}
                    </h2>
                    <p className="text-lg text-primary">{slide.para}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="flex flex-col lg:gap-0 gap-4 lg:flex-row pb-[80px] justify-between">
          <div className="lg:w-[64%] flex flex-col gap-10">
            <p className="text-[22px] text-[#666] leading-[40px]">
              {data?.descriptionTop}
            </p>
            <p className="text-base text-white leading-[36px]">
              {data?.descriptionBottom}
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {" "}
            <div className="flex flex-col gap-2">
              {" "}
              <p className="text-[12px] uppercase text-primary font-medium tracking-[5px]">
                {" "}
                client{" "}
              </p>{" "}
              <p className="text-[15px] text-white">{data?.client}</p>{" "}
            </div>{" "}
            <div className="flex flex-col gap-2">
              {" "}
              <p className="text-[12px] uppercase text-primary font-medium tracking-[5px]">
                {" "}
                Date{" "}
              </p>{" "}
              <p className="text-[15px] text-white">{data?.date}</p>{" "}
            </div>{" "}
            <div className="flex flex-col gap-2">
              {" "}
              <p className="text-[12px] uppercase text-primary font-medium tracking-[5px]">
                {" "}
                project{" "}
              </p>{" "}
              <p className="text-[15px] text-white ">{data?.project}</p>{" "}
            </div>{" "}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
