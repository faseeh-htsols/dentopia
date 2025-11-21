"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Container from "@/components/container";
import FooterBtn from "@/components/footer-btn";
import Wrapper from "@/components/wrapper";
import { FOOTER_NAVIGATION } from "@/constant/data";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);
const Footer = () => {
  // (Optional) If layout shifts after images load, refresh ST once:
  // useEffect(() => {
  //   const onLoad = () => ScrollTrigger.refresh();
  //   window.addEventListener("load", onLoad);
  //   return () => window.removeEventListener("load", onLoad);
  // }, []);
  return (
    <>
      <footer className="text-white bg-primary pt-[60px] relative">
        <div className="fixed bottom-4 right-4 z-10">
          <a href="https://wa.me/07886216926">
            <img
              src="/whatsapp.svg"
              alt="Whatsapp Icon"
              className="w-14 h-14"
            />
          </a>
        </div>
        <div>
          <Wrapper>
            <div>
              <h2 className="text-center text-[33px] lg:text-[40px] font-primary">
                LET&apos;S BUILD SOMETHING
                <br className="hidden lg:block" />{" "}
                <span className="text-secondary">AMAZING</span> TOGETHER
              </h2>
            </div>
            <div className="flex justify-center mt-[30px]">
              <FooterBtn href="/contact" gap color="secondary" bg="tertiary">
                START A PROJECT
              </FooterBtn>
            </div>
          </Wrapper>
        </div>
        <div className="pt-14">
          <Container>
            <div className="flex flex-row  flex-wrap lg:grid md:grid-cols-2 lg:gap-0 gap-6 lg:grid-cols-4">
              <div className="mb-2 lg:block flex justify-center items-center">
                <Link href={"/"}>
                  <Image
                    src={"/new-logo-cream.png"}
                    className="w-[80%] h-[130px] object-left object-contain"
                    width={300}
                    height={300}
                    alt="image"
                    quality={100}
                  />
                </Link>
                <ul className="flex gap-7 pl-[13.5px]  mt-4">
                  <li>
                    <a
                      href="https://www.facebook.com/profile.php?id=100064161007575&_rdr"
                      target="_blank"
                      className="w-[40px] h-[40px] border-1 border-secondary rounded-full flex justify-center items-center"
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
                      className="w-[40px] h-[40px] border-1 border-secondary rounded-full flex justify-center items-center"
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
                  <li>
                    <a
                      href="mailto:hello@dentopia.marketing"
                      className="w-[40px] h-[40px] border-1 border-secondary rounded-full flex justify-center items-center"
                    >
                      <span>
                        <Image
                          src={"/email-footer.svg"}
                          width={20}
                          height={20}
                          className="w-[20px] h-[20px]"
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
              <div>
                <h3 className="mb-5 relative after:content-[''] after:ml-[15px]  after:w-[4vw]  after:h-[1px]  after:bg-[#ffffff1a] after:inline-block after:align-middle">
                  <span className="py-[3px] font-primary px-[10px] text-base bg-assistant">
                    NAVIGATION
                  </span>
                </h3>
                <ul>
                  {FOOTER_NAVIGATION.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.link}
                        className="text-base text-font-clr  transition-all duration-300"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-5 relative after:content-[''] after:ml-[15px]  after:w-[4vw]  after:h-[1px]  after:bg-[#ffffff1a] after:inline-block after:align-middle">
                  <span className="py-[3px]  font-primary px-[10px] text-base bg-assistant">
                    CONTACT
                  </span>
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {/* <li className="text-sm">
                  <a href="tel:+001 225 3351" className="text-font-clr">
                    +001 225 3351
                  </a>
                </li> */}
                  <li className="text-base">
                    <a href="tel:07886 216926" className="text-font-clr">
                      <strong>T :</strong> 07886 216926
                    </a>
                  </li>
                  <li className="text-base">
                    <a
                      href="mailto:hello@dentopia.marketing"
                      className="text-font-clr"
                    >
                      <strong>E :</strong> hello@dentopia.marketing
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="mb-5 relative after:content-[''] after:ml-[15px]  after:w-[4vw]  after:h-[1px]  after:bg-[#ffffff1a] after:inline-block after:align-middle">
                  <span className="py-[3px]  font-primary px-[10px] text-base bg-assistant">
                    ADDRESS
                  </span>
                </h3>
                <div>
                  <p className="text-font-clr text-base">
                    Elsie Whiteley Innovation Centre, <br /> Hopwood Lane,{" "}
                    <br /> Halifax, HX1 5ER
                  </p>
                </div>
              </div>
            </div>
            <div className="py-7 mt-14 border-t border-brdr flex flex-col lg:flex-row justify-between">
              <p className="text-center text-font-clr text-[13px] lowercase">
                ©2025 dentopia marketing is a trading name of smile marketing
                and consultancy ltd. all rights reserved. company no: 12747521
              </p>
              <div className="flex justify-center gap-2">
                <Link
                  href="/cookie"
                  className="text-font-clr text-[13px] lowercase"
                >
                  Cookie Policy
                </Link>
                <Link
                  href="/privacy-policy"
                  className="text-font-clr text-[13px] lowercase"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-of-use"
                  className="text-font-clr text-[13px] lowercase"
                >
                  Terms of Use
                </Link>
              </div>
            </div>
          </Container>
        </div>
      </footer>
    </>
  );
};

export default Footer;
