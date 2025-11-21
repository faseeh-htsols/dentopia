import Wrapper from "@/components/wrapper";
import { THREE_BOXES } from "@/constant/data";
import Image from "next/image";
import React from "react";

const ThreeBoxes = () => {
  return (
    <div className="py-[30px] bg-tertiary text-white">
      <Wrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {THREE_BOXES.map((item, index) => (
            <div
              key={item.heading}
              className={`flex items-center gap-[20px] ${
                index !== 0
                  ? "md:pl-[30px] lg:pl-[50px] md:border-l md:border-primary"
                  : ""
              } ${index === 1 ? "border-t md:border-t-0 pt-4 md:pt-0" : ""}`}
            >
              <div className="shrink-0">
                <Image
                  src={item.icon}
                  alt={item.heading}
                  width={60}
                  height={60}
                  className="w-[50px] h-[50px] md:w-[60px] md:h-[60px]"
                />
              </div>
              <div>
                <p className="text-sm md:text-base text-primary font-medium">
                  {item.heading}
                </p>
                <p className="text-xs md:text-sm">{item.para}</p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default ThreeBoxes;
