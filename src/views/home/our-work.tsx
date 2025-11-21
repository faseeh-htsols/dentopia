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
    image: "/logo-brand-img.png",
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
    image: "/merchandising.png",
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
    image: "/seo-mock-up.webp",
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
    image: "/photography-videography.png",
  },
  {
    heading: "Consultancy",
    para: "Achieve your goals with expert insight and proven strategies that help your dental business grow efficiently and confidently.",
    image: "/consultancy.png",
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
          pinSpacing: true, // allow ScrollTrigger to reserve space
          end: () => `+=${totalWidth + window.innerHeight}`, // extend scroll distance slightly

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
              start: () => `top 105px`,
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
                start: () => `top 105px`,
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
        {/* {OUR_SERVICES_WORK.map((item) => (
          <article
            key={item.heading}
            className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 flex  flex-col relative group min-w-[100vw] lg:min-w-0"
            style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
          >
            <div className="h-[55%] bg-tertiary">
              <img
                src={item.image}
                className="w-full h-[50%] object-contain"
                alt={item.heading}
              />
            </div>
            <div className="grow w-full">
              <div className="bg-primary backdrop-blur-sm p-5 rounded-lg">
                <h3 className="text-2xl mb-2 font-primary">{item.heading}</h3>
                <p className="text-font-clr mb-4 w-[90%]">{item.para}</p>
                <Link
                  href={item.para}
                  className="bg-primary border border-white text-white px-5 py-2.5 text-sm font-medium inline-block"
                >
                  LEARN MORE
                </Link>
              </div>
            </div>
          </article>
        ))} */}
        {OUR_SERVICES_WORK.map((item) => (
          <article
            key={item.heading}
            className="h-[calc(100vh-105px)] max-h-[calc(100vh-105px)] ms-12 w-full lg:shrink-0 flex flex-col relative group min-w-[100vw] lg:min-w-0"
            style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
          >
            {/* Image takes remaining space */}
            <div className="flex-1 bg-tertiary flex items-center justify-center overflow-hidden">
              <img
                src={item.image}
                alt={item.heading}
                className="max-w-full max-h-full object-contain group-hover:scale-110 transition-all duration-500"
              />
            </div>

            {/* Content box grows naturally */}
            <div className="w-full flex-none mt-auto">
              <div className="bg-primary backdrop-blur-sm p-5 rounded-lg w-full">
                <h3 className="text-2xl mb-2 font-primary">{item.heading}</h3>
                <p className="text-font-clr mb-4 w-[90%]">{item.para}</p>
                <Link
                  href={item.link}
                  className="bg-primary border border-white text-white px-5 py-2.5 text-sm font-medium inline-block"
                >
                  LEARN MORE
                </Link>
              </div>
            </div>
          </article>
        ))}

        <article
          ref={lastHeadingRef}
          className="max-h-screen h-screen flex flex-col justify-center px-[50px] min-w-[100vw] lg:min-w-0"
        >
          <h2
            className="text-[15vw] leading-[15vw] text-transparent font-primary"
            style={{ WebkitTextStroke: "2px #F9EEDC" }}
          >
            OUR
          </h2>
          <h2
            className="text-[15vw] leading-[15vw] text-transparent text-end font-primary"
            style={{ WebkitTextStroke: "2px #F9EEDC" }}
          >
            SERVICES
          </h2>
        </article>
      </div>
    </section>
  );
};

export default OurWork;
