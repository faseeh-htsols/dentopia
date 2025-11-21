import Wrapper from "@/components/wrapper";
import React from "react";

const ProvideYou = () => {
  return (
    <div
      className=" text-font-clr py-[60px] md:py-[100px] lg:py-[120px]"
      style={{
        background:
          "linear-gradient(to bottom,#f8eddb 0%, #f8eddb 70%, #28797c 70%, #28797c 100%), url(/bg-dot.png)",
      }}
    >
      <Wrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[40px] md:gap-x-[60px] gap-y-[20px] md:gap-y-[30px] mb-[30px] md:mb-[50px]">
          <div>
            <h2 className="text-[36px] text-primary  uppercase  tracking-[2px] mb-[20px] leading-tight">
              Our Story
            </h2>
            <p className="text-[19px] text-assistant mb-4">
              Dentopia began with a simple belief: dental practices deserve
              marketing partners who truly understand their world.
            </p>
            <p className="text-[19px] text-assistant">
              After years spent working within the dental industry — leading
              practices, supporting large clinical teams, and helping brands
              grow — we recognised how powerful it is when marketing aligns
              perfectly with the needs of a modern clinic.
            </p>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-[19px] text-assistant  mb-[20px]">
              We saw an opportunity to bring together industry insight, creative
              strategy, and a deep understanding of patient behaviour.
            </p>
            <p className="text-[19px] text-assistant">
              So we built Dentopia: a marketing agency shaped by real dental
              experience. Today, we support practices across the UK in
              strengthening their online presence, attracting the right
              patients, and achieving sustainable, measurable growth.
            </p>
          </div>
        </div>
      </Wrapper>
      <div className="bg-[url(/bg-dot.png)] bg-[linear-gradient(to_bottom,#0C1E20_0%,#0C1E20_50%,#131313_50%,#131313_100%)] pt-[30px] md:pt-[40px] lg:pt-[50px]">
        <Wrapper>
          <div className="flex flex-col md:flex-row md:justify-between gap-4 md:gap-0">
            <img
              src="/about-us/s1.jpg"
              className="w-full md:w-[65%] shrink-0 h-[240px] sm:h-[320px] md:h-[500px] lg:h-[600px] object-cover"
              alt=""
            />
            <img
              src="/about-us/s2.jpg"
              className="w-full md:w-[33%] shrink-0 h-[240px] sm:h-[320px] md:h-[500px] lg:h-[600px] object-cover"
              alt=""
            />
          </div>
        </Wrapper>
      </div>
    </div>
  );
};

export default ProvideYou;
