import Button from "@/components/button";
import Wrapper from "@/components/wrapper";
import React from "react";
import Image from "next/image";
const Banner = () => {
  return (
    <div className="pt-[180px] relative">
      <div className="absolute inset-0 w-full h-full bg-[url(/bg-two.svg)] bg-cover  bg-center opacity-25"></div>
      <Wrapper>
        <div className="pb-[80px] text-tertiary">
          <div className="flex flex-col lg:flex-row justify-between border-b border-brdr pb-[30px] mb-[30px]">
            <h1 className="text-[40px] lg:text-left text-center uppercase font-primary tracking-[2px] font-medium ">
              PORTFOLIO
            </h1>
            <p className="max-w-[400px] text-[18px] text-center lg:text-end text-secondary">
              See how we turn ideas into growth. Each project in our portfolio
              shows how strategic design and dental expertise come together to
              create brands that lead, connect, and convert.
            </p>
          </div>
          <div className="flex relative flex-row justify-between items-center">
            <p className="text-[18px] text-secondary">MARKETING AGENCY</p>
            <div>
              <ul className="flex gap-2.5">
                <li>
                  <a
                    href="https://www.facebook.com/profile.php?id=100064161007575&_rdr"
                    target="_blank"
                    className=" border-1 border-transparent rounded-full flex justify-center items-center"
                  >
                    <span>
                      <Image
                        src={"/facebook-f-brands-solid-full.svg"}
                        width={20}
                        height={20}
                        className="w-[25px] h-[25px]"
                        alt="Facebook"
                      />
                    </span>
                    <span className="text-sm font-bold opacity-0 text-white origin-bottom absolute top-1/2 left-1/2">
                      FB
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/dentopia_marketing/"
                    target="_blank"
                    className=" border-1 border-transparent rounded-full flex justify-center items-center"
                  >
                    <span>
                      <Image
                        src={"/instagram-brands-solid-full.svg"}
                        width={20}
                        height={20}
                        className="w-[25px] h-[25px]"
                        alt="Facebook"
                      />
                    </span>
                    <span className="text-sm font-bold opacity-0 text-white origin-bottom absolute top-1/2 left-1/2">
                      IN
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Banner;
