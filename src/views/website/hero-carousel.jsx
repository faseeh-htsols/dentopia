"use client";

import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  A11y,
  EffectFade,
} from "swiper/modules";
import gsap from "gsap";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const SLIDES = [
  {
    id: 1,
    title: "MEN Fashion",
    upper: "Photography",
    img: "/website/latest/1.jpg",
    caption:
      "Jaramillo Published June 15th 2022 Caption #1 Caption #2 Caption #3 How is your visual identity? we",
  },
  {
    id: 2,
    title: "visionaid",
    upper: "CREATIVE - Photography",
    img: "/website/latest/2.jpg",
    caption:
      "Meet VisionAid™. Patents Pending. Wondour™ was tasked with creating a pair of electronic glasses that can help legally-blind and low-vision people",
  },
  {
    id: 3,
    upper: "Photography - Production",
    title: "AUDI RS",
    img: "/website/latest/3.jpg",
    caption:
      "This optional section is only applicable to posts. It is a space for you to write a summary of the post.",
  },
  {
    id: 4,
    upper: "Production",
    title: "OPEN RUN",
    img: "/website/latest/4.jpg",
    caption:
      "ABOUT THE PROJECT Wondour™ was tasked with creating a pair of electronic glasses that can help legally-blind and low-vision people see",
  },
  {
    id: 5,
    upper: "Photography - Production",
    title: "DOG CHOW",
    img: "/website/latest/4.jpg",
    caption:
      "This optional section is only applicable to posts. It is a space for you to write a summary of the post.",
  },
  {
    id: 6,
    upper: "Production",
    title: "HEADPHONES",
    img: "/website/latest/4.jpg",
    caption:
      "ABOUT THE PROJECT Mode is an audio range designed to provide optimal performance and comfort for every mode of use. The",
  },
];

export default function HeroCarousel() {
  const swiperRef = useRef(null);
  const tlRef = useRef(null);
  const webglMap = useRef(new Map());
  const HoverEffectCtor = useRef(null);
  const initialized = useRef(false);

  // ---- helpers -------------------------------------------------------------
  const getSlideParts = (slideEl) => {
    if (!slideEl) return { img: null, items: [], webglWrap: null };
    const img = slideEl.querySelector(".js-img");
    const items = Array.from(slideEl.querySelectorAll("[data-anim]"));
    const webglWrap = slideEl.querySelector(".webgl-wrap");
    return { img, items, webglWrap };
  };

  const getProgressUniform = (fx) => {
    if (!fx || !fx.uniforms) return null;
    return (
      fx.uniforms.progress ||
      fx.uniforms.uProgress ||
      fx.uniforms.dispFactor ||
      fx.uniforms.uDispFactor ||
      fx.uniforms.mixFactor ||
      null
    );
  };

  const waitForImage = async (imgEl) => {
    try {
      if (imgEl.decode) await imgEl.decode();
      else if (!imgEl.complete) {
        await new Promise((res, rej) => {
          imgEl.onload = () => res();
          imgEl.onerror = (e) => rej(e);
        });
      }
    } catch {}
  };

  const waitForSize = async (el) => {
    for (let i = 0; i < 20; i++) {
      await new Promise((r) => requestAnimationFrame(r));
      const { width, height } = el.getBoundingClientRect();
      if (width > 0 && height > 0) return;
    }
  };

  const buildTransition = ({ current, next, curIndex, nextIndex }) => {
    const cur = getSlideParts(current);
    const nxt = getSlideParts(next);
    if (!nxt.img) return gsap.timeline();

    gsap.set(nxt.img, { scale: 1.04, opacity: 0 });
    if (nxt.items.length) gsap.set(nxt.items, { y: 18, opacity: 0 });

    const tl = gsap.timeline({
      defaults: { duration: 0.7, ease: "power3.out" },
    });

    if (cur.items.length)
      tl.to(cur.items, { y: -18, opacity: 0, stagger: 0.05 }, 0);
    if (cur.img) tl.to(cur.img, { scale: 1.02, opacity: 0 }, 0);

    tl.add(() => {
      current.classList.remove("is-active");
      next.classList.add("is-active");
    }, 0.3);

    tl.to(nxt.img, { scale: 1, opacity: 1 }, 0.35);
    if (nxt.items.length)
      tl.to(nxt.items, { y: 0, opacity: 1, stagger: 0.05 }, 0.4);

    // distortion crossfade via uniforms
    const curFx = webglMap.current.get(curIndex);
    const nxtFx = webglMap.current.get(nextIndex);
    const curProg = getProgressUniform(curFx);
    const nxtProg = getProgressUniform(nxtFx);

    if (nxtProg) nxtProg.value = 0;
    if (curProg) curProg.value = 1;

    if (nxtProg)
      tl.to(nxtProg, { value: 1, duration: 1.1, ease: "power2.out" }, 0.15);
    if (curProg)
      tl.to(curProg, { value: 0, duration: 1.1, ease: "power2.out" }, 0.15);

    return tl;
  };

  const initHoverEffectForSlide = async (slideEl, index) => {
    if (!slideEl) return;
    const { webglWrap } = getSlideParts(slideEl);
    if (!webglWrap || webglMap.current.get(index)) return;

    if (!HoverEffectCtor.current) {
      const mod = await import("hover-effect");
      HoverEffectCtor.current = mod.default || mod;
    }

    const imgEl = slideEl.querySelector(".js-img");
    if (!imgEl) return;

    // ensure assets + size ready
    await waitForImage(imgEl);
    await waitForSize(webglWrap);

    // choose next slide image as image2
    const slidesEls = Array.from(
      slideEl.parentElement.querySelectorAll(".swiper-slide")
    );
    const myIdx = slidesEls.indexOf(slideEl);
    const nextIdx = (myIdx + 1) % slidesEls.length;
    const nextImgEl = slidesEls[nextIdx]?.querySelector(".js-img");

    const image1 = imgEl.currentSrc || imgEl.getAttribute("src") || "";
    const image2 =
      nextImgEl?.currentSrc || nextImgEl?.getAttribute?.("src") || image1;

    // use full-size canvas (no imagesRatio) to fill wrapper
    let fx;
    try {
      fx = new HoverEffectCtor.current({
        parent: webglWrap,
        intensity: 0.8,
        image1,
        image2,
        displacementImage: "/displacement_glitch.png", // ensure this exists in /public
      });
    } catch (e) {
      console.error("hover-effect init failed:", e);
      return;
    }

    const prog = getProgressUniform(fx);
    if (prog) prog.value = 0;

    // show canvas, hide DOM img
    imgEl.style.opacity = "0";
    webglMap.current.set(index, fx);
  };

  const attachEventsAndInit = async (swiper) => {
    if (initialized.current) return;
    initialized.current = true;

    const idxs = [
      swiper.activeIndex,
      swiper.activeIndex + 1,
      swiper.activeIndex - 1,
    ].filter((i) => i >= 0 && i < swiper.slides.length);
    await Promise.all(
      idxs.map((i) => initHoverEffectForSlide(swiper.slides[i], i))
    );

    const first = swiper.slides[swiper.activeIndex];
    if (first) {
      const { img, items } = getSlideParts(first);
      if (img) gsap.set(img, { clearProps: "all" });
      if (items.length) gsap.set(items, { clearProps: "all" });
      first.classList.add("is-active");
    }

    const onStart = async () => {
      const curIndex = swiper.previousIndex ?? swiper.activeIndex;
      const nextIndex = swiper.activeIndex;

      await Promise.all([
        initHoverEffectForSlide(swiper.slides[curIndex], curIndex),
        initHoverEffectForSlide(swiper.slides[nextIndex], nextIndex),
      ]);

      const current = swiper.slides[curIndex];
      const next = swiper.slides[nextIndex];

      if (tlRef.current) tlRef.current.kill();
      tlRef.current = buildTransition({ current, next, curIndex, nextIndex });
    };

    const onEnd = () => {
      const active = swiper.slides[swiper.activeIndex];
      const { img, items } = getSlideParts(active);
      if (img) gsap.set(img, { clearProps: "transform,opacity" });
      if (items.length) gsap.set(items, { clearProps: "transform,opacity" });
    };

    swiper.on("slideChangeTransitionStart", onStart);
    swiper.on("slideChangeTransitionEnd", onEnd);

    // cleanup when swiper destroys
    swiper.once("destroy", () => {
      swiper.off("slideChangeTransitionStart");
      swiper.off("slideChangeTransitionEnd");
    });
  };

  // global cleanup on unmount
  useEffect(() => {
    return () => {
      if (tlRef.current) tlRef.current.kill();
      webglMap.current.forEach((fx) => {
        try {
          fx?.destroy?.();
        } catch {}
      });
      webglMap.current.clear();
    };
  }, []);

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-screen py-[40px] sm:py-[60px] md:py-[90px] px-[20px] sm:px-[40px] md:px-[60px] xl:px-[120px]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, A11y, EffectFade]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          attachEventsAndInit(swiper);
        }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        centeredSlides
        grabCursor
        speed={1900}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        spaceBetween={24}
        slidesPerView={1}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet custom-bullet",
          bulletActiveClass:
            "swiper-pagination-bullet-active custom-bullet-active",
        }}
        navigation
        className="h-full !pb-12"
      >
        {SLIDES.map((s) => (
          <SwiperSlide key={s.id} className="!h-full">
            <article className="group relative h-full overflow-hidden  shadow-md will-change-transform">
              <div className="relative h-full w-full">
                <div className="webgl-wrap pointer-events-none absolute inset-0 z-[2]" />
                <img
                  src={s.img}
                  alt={s.title}
                  loading="eager"
                  decoding="async"
                  className="js-img absolute inset-0 h-full w-full object-cover"
                />
              </div>

              {/* caption */}
              <div className="absolute inset-x-0 bottom-0 h-full z-10 p-3 sm:p-4 md:p-5">
                <div className="rounded-xl h-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-white flex flex-col justify-end">
                  {/* {s.upper && ( */}
                  <p className="tracking-[2px] sm:tracking-[3px] mb-4 sm:mb-6 md:mb-10 uppercase text-font-clr text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-white before:left-0 before:rounded-full">
                    <span>{s.upper}</span>
                  </p>
                  {/* )} */}
                  <h3
                    className="font-semibold font-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl uppercase"
                    data-anim
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-xs sm:text-sm md:text-[15px] opacity-90 mt-[10px] sm:mt-[15px] md:mt-[20px] max-w-full sm:max-w-[400px] md:max-w-[570px] line-clamp-3 sm:line-clamp-4 md:line-clamp-none"
                    data-anim
                  >
                    {s.caption}
                  </p>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* bullets + make canvas truly fill */}
      <style jsx global>{`
        .custom-bullet {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          opacity: 0.4;
          transition: width 0.25s, opacity 0.25s;
        }
        .custom-bullet-active {
          width: 22px;
          opacity: 1;
        }
        .swiper-pagination {
          bottom: 14px !important;
        }
        .webgl-wrap > canvas {
          width: 100% !important;
          height: 100% !important;
          display: block;
        }
      `}</style>
    </div>
  );
}
