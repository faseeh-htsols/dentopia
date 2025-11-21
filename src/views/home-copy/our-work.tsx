"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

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
          start: "top top",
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
      className="relative h-screen w-full overflow-hidden bg-secondary"
    >
      <div ref={containerRef} className="flex text-white pr-10">
        <article
          ref={firstHeadingRef}
          className="px-12 lg:mx-12 w-full lg:w-[calc(70%-50px)] flex flex-col justify-center lg:shrink-0 min-w-[100vw] lg:min-w-0"
        >
          <h2
            className="text-[15vw] leading-[15vw] opacity-50 text-transparent font-primary"
            style={{ WebkitTextStroke: "2px #737572" }}
          >
            OUR
          </h2>
          <h2
            className="text-[15vw] text-end leading-[15vw] opacity-80 text-transparent font-primary"
            style={{ WebkitTextStroke: "2px #28797c" }}
          >
            WORK
          </h2>
        </article>
        <article
          className="h-screen max-h-screen ms-12 w-full lg:shrink-0 relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src="/1.1.jpg"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 1"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-assistant/75 backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Website Design & Development
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl.
              </p>
              <Link
                href="/what-we-do/website-development"
                className="bg-primary text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                VIEW CASE STUDY →
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-screen max-h-screen ms-12 w-full lg:shrink-0 relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src="/2.2.jpg"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 2"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-assistant/75 backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Photography & Videography
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl.
              </p>
              <Link
                href="/what-we-do/photography-videography"
                className="bg-primary text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                VIEW CASE STUDY →
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-screen max-h-screen ms-12 w-full lg:shrink-0 relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src="/3.3.jpg"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 3"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-assistant/75 backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Social Media Marketing
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl.
              </p>
              <Link
                href="/what-we-do/social-media-marketing"
                className="bg-primary text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                VIEW CASE STUDY →
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-screen max-h-screen ms-12 w-full lg:shrink-0 relative group min-w-[100vw] lg:min-w-0"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src="/4.4.jpg"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 4"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-assistant/75 backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Logo & Brand Design
              </h3>
              <p className="text-font-clr mb-4 w-[90%]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl.
              </p>
              <Link
                href="/what-we-do/logo-brand-design"
                className="bg-primary text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                VIEW CASE STUDY →
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-screen max-h-screen ms-12 w-full lg:shrink-0 min-w-[100vw] lg:min-w-0 relative group"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src="/5.5.jpg"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-assistant/75 backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">
                Print Marketing & Merchandising
              </h3>
              <p className="text-font-clr mb-4 w-full">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl.
              </p>
              <Link
                href="/what-we-do/print-marketing-merchandising"
                className="bg-primary text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                VIEW CASE STUDY →
              </Link>
            </div>
          </div>
        </article>
        <article
          className="h-screen max-h-screen ms-12 w-full lg:shrink-0 min-w-[100vw] lg:min-w-0 relative group"
          style={{ maxWidth: "calc((100% / 2.5) - 50px)" }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src="/5.5.jpg"
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300"
              alt="Project 5"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full ">
            <div className="bg-assistant/75 backdrop-blur-sm p-5 rounded-lg">
              <h3 className="text-2xl mb-2 font-primary">Consultancy</h3>
              <p className="text-font-clr mb-4 w-full">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl.
              </p>
              <Link
                href="/what-we-do/consultancy"
                className="bg-primary text-white px-5 py-2.5 text-sm font-medium inline-block"
              >
                VIEW CASE STUDY →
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
            style={{ WebkitTextStroke: "2px #737572" }}
          >
            AWESOME
          </h2>
          <h2
            className="text-[15vw] leading-[15vw] text-transparent text-end font-primary"
            style={{ WebkitTextStroke: "2px #28797c" }}
          >
            DESIGNS
          </h2>
        </article>
      </div>
    </section>
  );
};

export default OurWork;
