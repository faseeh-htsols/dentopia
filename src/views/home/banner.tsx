"use client";
import Container from "@/components/container";
import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FooterBtn from "@/components/footer-btn";

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
  const container = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      // Reveal main panel
      gsap.to(mainRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.8,
        delay: 1,
        ease: "power3.out",
      });

      // Parallax background image
      gsap.fromTo(
        imageRef.current,
        { y: "-20%" },
        {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            // onEnter: () => {
            //   ScrollTrigger.refresh();
            // },
          },
        }
      );

      // Contact-style fade + move up on scroll
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top top",
          end: "40% top", // same feel as contact banner
          scrub: true,
        },
      });
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="bg-[linear-gradient(to_bottom,theme(colors.primary)_70%,theme(colors.secondary)_30%)]"
    >
      <Container className="pt-10 hidden  lg:flex">
        <div
          ref={mainRef}
          className="p-6 relative  h-[calc(100vh_-_100px)] w-full mt-[50px] flex items-center"
          style={{
            clipPath: "inset(100% 0 0 0)",
          }}
        >
          <img
            ref={imageRef}
            src="/home-banner-new-with-girl.png"
            alt="image"
            className="absolute inset-0 w-full h-full object-cover "
          />
          <div ref={contentRef} className="flex flex-col gap-8 relative w-full">
            {/* <div className="h1-banner">
              <h1 className="font-primary  text-primary uppercase font-semibold">
                DENTOPIA
              </h1>
              <p className="text-tertiary marketing font-extrabold">
                {" "}
                Marketing
              </p>{" "}
              <br className="brs-h1" />
              <p className="text-assistant font-semibold">and Consultancy</p>
            </div>
            <div className="para-banner">
              <p className="text-[15px] md:text-base text-assistant max-w-[670px] xl:text-3xl">
                Helping dental practices thrive with expert marketing strategies
                that grow your business, attract more patients, and keep you and
                your patients smiling.
              </p>
            </div> */}
          </div>
          <div className="absolute bottom-18 z-10 lg:block hidden">
            <FooterBtn
              href="/contact"
              bg="secondary"
              color="secondary"
              hoverColor="primary"
              banner
              gap
            >
              LET’S BUILD SOMETHING <br /> AMAZING TOGETHER
            </FooterBtn>
          </div>
          <div className="absolute top-14 right-12 flex flex-col gap-6">
            <a
              href="https://www.facebook.com/profile.php?id=100064161007575&_rdr"
              target="_blank"
            >
              <img
                src={"/facebook-design.svg"}
                className="w-[54px] h-[54px]"
                alt="facebook icon"
              />
            </a>
            <a
              href="https://www.instagram.com/dentopia_marketing/"
              target="_blank"
            >
              <img
                src={"/insta-design.svg"}
                className="w-[54px] h-[54px]"
                alt="Instagram icon"
              />
            </a>
          </div>
          {/* <div className="absolute bottom-0 h-full w-[30%] right-[4%] flex items-end">
            <img
              src="/home-banner-girl.png"
              className="w-full h-full object-contain object-bottom-right"
              alt=""
            />
          </div> */}
        </div>
      </Container>
      <Container className="pt-[100px] flex  lg:hidden">
        <div>
          <h1 className="hidden">Dentopia Marketing and Consultancy</h1>
          <div className="flex flex-col items-center pt-4 mb-4">
            <span className="text-[40px] text-center text-white font-bold">
              DENTOPIA
            </span>
            <span className="text-[40px] font-extrabold text-tertiary text-center">
              MARKETING
            </span>
            <span className="text-[30px] text-white text-center">
              AND CONSULTANCY
            </span>
          </div>
          <div>
            <img
              src={"/home-banner-mb.jpg"}
              alt="home banner"
              className="h-[300px] w-full object-contain"
            />
          </div>
          <div className="mt-5">
            <FooterBtn
              href="/contact"
              bg="tertiary"
              color="primary"
              hoverColor="primary"
              banner
              gap
            >
              LET’S BUILD SOMETHING <br /> AMAZING TOGETHER
            </FooterBtn>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Banner;
