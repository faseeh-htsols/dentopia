import Wrapper from "@/components/wrapper";
import { BRANDS_SERVICES } from "@/constant/data";
import Image from "next/image";
import React from "react";

const TwentyFiveYears = () => {
  return (
    <div className="relative py-[60px] sm:py-[90px] md:py-[120px] bg-[url(/bg-dot.png)] bg-assistant">
      <Wrapper>
        <div className="grid grid-cols-1 md:grid-cols-[35%_65%] gap-8 md:gap-0">
          <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left">
            <span
              className="text-transparent bg-[url(/bg-two.svg)] text-[80px] sm:text-[100px] md:text-[114px] bg-cover bg-center font-semibold leading-[70px] sm:leading-[80px] md:leading-[90px] font-secondary"
              style={{
                WebkitTextStroke: "2px sm:1.5px #fff",
                backgroundClip: "text",
                transform: "scale3d(1, 1.2, 1)",
              }}
            >
              <span
                style={{
                  WebkitTextStroke: "2px #28797c",
                  backgroundClip: "text",
                  transform: "scale3d(1, 1.2, 1)",
                }}
              >
                25
              </span>
            </span>
            <p className="mt-[15px] sm:mt-[20px] md:mt-[30px] text-white font-primary tracking-[1px] sm:tracking-[2px] font-medium text-[16px] sm:text-[18px] md:text-[22px]">
              YEARS OF <br className="hidden sm:block" /> DIGITAL EXPERIENCE
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {BRANDS_SERVICES.map((item, index) => (
              <div
                key={index}
                className="min-h-[120px] sm:min-h-[150px] md:min-h-[190px] flex justify-center items-center text-center border-b border-r border-brdr"
              >
                <div>
                  <Image
                    src={item}
                    width={120}
                    height={40}
                    className="w-[80px] sm:w-[100px] md:w-[120px] h-auto"
                    alt="image"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default TwentyFiveYears;
