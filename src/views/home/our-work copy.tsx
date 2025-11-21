"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);
const OUR_SERVICES_WORK = [
  {
    heading: "Logo & Brand Design",
    para: "We design distinctive logos and cohesive brand identities that reflect who you are, strengthen recognition, and make your practice stand out.",
    link: "/services/logo-brand-design",
    image: "/logo-brand-work.png",
  },
  {
    heading: "Print Marketing",
    para: "Elevate your brand with high-quality print materials that capture attention, communicate professionalism, and leave a lasting impression on patients and partners.",
    link: "/services/print-marketing",
    image: "/print-marketing-work.png",
  },
  {
    heading: "Merchandising",
    para: "Turn everyday items into powerful branding tools with custom merchandise that enhances visibility, strengthens loyalty, and keeps your practice front of mind.",
    link: "/services/merchandising",
    image: "/merchandising-work.png",
  },
  {
    heading: "Website Development",
    para: "We create sleek, high-performing websites that combine elegant design with functionality to attract, engage, and convert your ideal patients.",
    link: "/services/website-development",
    image: "/website-development.png",
  },
  {
    heading: "Search Engine Optimisation (SEO)",
    para: "Increase visibility, attract quality leads, and grow your patient base with tailored SEO strategies designed for dental professionals.",
    link: "/services/seo",
    image: "/seo-work.png",
  },
  {
    heading: "Social Media Marketing",
    para: "Grow your online presence with smart, strategic social content that builds engagement, boosts credibility, and attracts new patients to your practice.",
    link: "/services/social-media-marketing",
    image: "/social-media-marketing.png",
  },
  {
    heading: "Photography & Videography",
    para: "Showcase your practice with professional imagery and video that highlight your team, your treatments, and the patient experience you deliver.",
    link: "/services/photography-and-videography",
    image: "/phtoto-video-home.png",
  },
  {
    heading: "Consultancy",
    para: "Achieve your goals with expert insight and proven strategies that help your dental business grow efficiently and confidently.",
    image: "/consultancy-work.png",
    link: "/services/consultancy",
  },
];
const OurWork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const firstHeadingRef = useRef<HTMLDivElement>(null);
  const lastHeadingRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!container || !section) return;

      const totalWidth = container.scrollWidth - window.innerWidth;

      // Horizontal scroll
      gsap.to(container, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 105px",
          end: () => `+=${totalWidth + 200}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Animate first heading (move out)
      const headingsOne = firstHeadingRef.current?.querySelectorAll("h2");
      if (headingsOne && headingsOne.length > 0) {
        headingsOne?.forEach((item, index) => {
          gsap.to(item, {
            y: index === 0 ? -50 : 50,
            opacity: 0.2,
            scrollTrigger: {
              trigger: section,
              start: () => `top top`,
              end: () => `+=700`,
              scrub: true,
            },
            stagger: 0.2,
          });
        });
      }

      // Animate last heading (move closer)
      const headings = lastHeadingRef.current?.querySelectorAll("h2");
      if (headings && headings.length > 0) {
        headings.forEach((item, index) => {
          gsap.fromTo(
            item,
            { yPercent: index === 0 ? -400 : 400, opacity: 0.2 },
            {
              yPercent: index === 0 ? 0 : 0,
              opacity: 0.9,
              scrollTrigger: {
                trigger: section,
                start: () => `top top`,
                end: () => `+=${totalWidth + 1000}`,
                scrub: true,
              },
              stagger: 0.2,
            }
          );
        });
      }
    },
    { scope: sectionRef }
  );
  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-assistant"
    >
      <div ref={containerRef} className="flex text-white pr-10">
        <article
          ref={firstHeadingRef}
          className="px-12 lg:mx-12 w-full lg:w-[calc(70%-50px)] flex flex-col justify-center lg:shrink-0 min-w-[100vw] lg:min-w-0"
        >
          <h2
            className="text-[13vw] leading-[13vw] opacity-50 text-transparent font-primary"
            style={{ WebkitTextStroke: "2px #F9EEDC" }}
          >
            OUR
          </h2>
          <h2
            className="text-[13vw] text-end leading-[13vw] opacity-80 text-transparent font-primary"
            style={{ WebkitTextStroke: "2px #F9EEDC" }}
          >
            SERVICES
          </h2>
        </article>
        {/* <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden  rounded-lg">
            <img
              src="/logo-brand-work.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 4"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Logo & Brand Design
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                We design distinctive logos and cohesive brand identities that
                reflect who you are, strengthen recognition, and make your
                practice stand out.
              </p>
              <Link
                href="/services/logo-brand-design"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 min-w-[100vw] lg:min-w-0 relative group"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden  rounded-lg">
            <img
              src="/print-marketing-work.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">Print Marketing</h3>
              <p className="text-font-clr mb-4 w-full">
                Elevate your brand with high-quality print materials that
                capture attention, communicate professionalism, and leave a
                lasting impression on patients and partners.
              </p>
              <Link
                href="/services/print-marketing"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 min-w-[100vw] lg:min-w-0 relative group"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden  rounded-lg">
            <img
              src="/merchandising-work.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">Merchandising</h3>
              <p className="text-font-clr mb-4 w-full">
                Turn everyday items into powerful branding tools with custom
                merchandise that enhances visibility, strengthens loyalty, and
                keeps your practice front of mind.
              </p>
              <Link
                href="/services/merchandising"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article> */}
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 flex justify-end flex-col relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          {/* <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg">
            <img
              src="/web-dev-work.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 1"
            />
          </div> */}
          <div className="flex grow items-center bg-tertiary">
            <img
              src="/website-development.png"
              className="w-full h-[80%] object-contain"
              alt=""
            />
          </div>
          <div className=" w-full ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Website Development
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                We create sleek, high-performing websites that combine elegant
                design with functionality to attract, engage, and convert your
                ideal patients.
              </p>
              <Link
                href="/services/website-development"
                className="bg-primary border border-white text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 min-w-[100vw] lg:min-w-0 relative group"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg">
            <img
              src="/seo-work.png "
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Search Engine Optimisation (SEO)
              </h3>
              <p className="text-font-clr mb-4 w-full">
                Increase visibility, attract quality leads, and grow your
                patient base with tailored SEO strategies designed for dental
                professionals.
              </p>
              <Link
                href="/services/seo"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] overflow-hidden ms-12 w-full lg:shrink-0 flex justify-end flex-col relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="flex grow items-center bg-tertiary">
            <img
              src="/social-media-marketing.png"
              className="w-full h-[60%] object-contain"
              alt=""
            />
          </div>
          {/* <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg">
            <img
              src="/social-media-work.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 3"
            />
          </div> */}
          <div className="">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Social Media Marketing
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                Grow your online presence with smart, strategic social content
                that builds engagement, boosts credibility, and attracts new
                patients to your practice.
              </p>
              <Link
                href="/services/social-media-marketing"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg">
            <img
              src="/phtoto-video-home.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 2"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Photography & Videography
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                Showcase your practice with professional imagery and video that
                highlight your team, your treatments, and the patient experience
                you deliver.
              </p>
              <Link
                href="/services/photography-and-videography"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 min-w-[100vw] lg:min-w-0 relative group"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg">
            <img
              src="/consultancy-work.png"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full  ">
            <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">Consultancy</h3>
              <p className="text-font-clr mb-4 w-full">
                Achieve your goals with expert insight and proven strategies
                that help your dental business grow efficiently and confidently.
              </p>
              <Link
                href="/services/consultancy"
                className="bg-primary border-white border text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                LEARN MORE
              </Link>
            </div>
          </div>
        </article>
        <article
          ref={lastHeadingRef}
          className="max-h-screen h-screen flex flex-col justify-center px-[50px] min-w-[100vw] lg:min-w-0"
        >
          <h2
            className="text-[15vw] leading-[15vw] text-transparent font-primary"
            style={{ WebkitTextStroke: "2px #F9EEDC" }}
          >
            AWESOME
          </h2>
          <h2
            className="text-[15vw] leading-[15vw] text-transparent text-end font-primary"
            style={{ WebkitTextStroke: "2px #F9EEDC" }}
          >
            DESIGNS
          </h2>
        </article>
      </div>
    </section>
  );
};

export default OurWork;
