"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Keyboard } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

type Item = { src: string; caption?: string };

const Lightbox = ({
  open,
  onClose,
  items,
  startIndex = 0,
}: {
  open: boolean;
  onClose: () => void;
  items: Item[];
  startIndex?: number;
}) => {
  const [active, setActive] = useState<number>(startIndex);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [mainSwiper, setMainSwiper] = useState<SwiperClass | null>(null);

  useEffect(() => {
    setActive(startIndex);
  }, [startIndex, open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose, active]);

  const goToNext = () => {
    if (mainSwiper) {
      mainSwiper.slideNext();
    }
  };

  const goToPrevious = () => {
    if (mainSwiper) {
      mainSwiper.slidePrev();
    }
  };

  if (!open) return null;

  // CSS custom properties typed safely
  const navStyles: React.CSSProperties & Record<string, string> = {
    "--swiper-navigation-color": "#ffffff",
    "--swiper-navigation-size": "28px",
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 flex flex-col">
      {/* Top bar - Enhanced with additional controls */}
      <div className="flex items-center justify-between px-6 py-4 text-white">
        <div className="text-lg font-light">
          {active + 1} / {items.length}
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Search"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Play"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Fullscreen"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Grid"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-xl"
            aria-label="Close"
          >
            ×
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 relative flex items-center justify-center px-16">
        {/* Navigation arrows - Custom arrows with better styling */}
        <button
          onClick={goToPrevious}
          className="absolute left-8 z-10 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
          aria-label="Previous image"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-8 z-10 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
          aria-label="Next image"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Main Swiper */}
        <Swiper
          modules={[Navigation, Thumbs, Keyboard]}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          keyboard={{ enabled: true }}
          initialSlide={startIndex}
          thumbs={{ 
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            swiper: thumbsSwiper && !(thumbsSwiper as any).destroyed ? thumbsSwiper : null 
          }}
          onSlideChange={(swiper) => setActive(swiper.activeIndex)}
          onSwiper={setMainSwiper}
          className="w-full max-w-4xl h-full"
          style={navStyles}
        >
          {items.map((item, idx) => (
            <SwiperSlide key={idx} className="flex justify-items-center justify-center">
              <div className="w-[90vh] h-[65vh] flex justify-items-center justify-center">
                <img
                  src={item.src}
                  alt={item.caption || `Image ${idx + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Caption */}
              {item.caption && (
                <div className="absolute left-1/2 transform -translate-x-1/2 text-white text-center px-4">
                  <p className="text-lg  px-3  rounded">{item.caption}</p>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Thumbnail strip - Enhanced with circular thumbnails */}
      <div className="px-3 py-3 flex justify-center bg-gray/10">
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          watchSlidesProgress
          spaceBetween={12}
          slidesPerView={Math.min(6, items.length)}
          className="max-w-3xl"
        >
          {items.map((item, idx) => (
            <SwiperSlide key={`thumb-${idx}`} className="!w-17 !h-17">
              <div
                className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                  active === idx 
                    ? "border-white shadow-lg " 
                    : "border-gray-600 hover:border-gray-400 opacity-70 hover:opacity-100"
                }`}
                onClick={() => {
                  setActive(idx);
                  if (mainSwiper) mainSwiper.slideTo(idx);
                }}
                aria-label={`Go to image ${idx + 1}`}
              >
                <img 
                  src={item.src} 
                  alt={item.caption || `Thumbnail ${idx + 1}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Lightbox;