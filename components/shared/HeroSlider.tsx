
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Pagination } from "swiper/modules";
import Image from "next/image";

import MainButton from "./Button";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { useEffect, useState } from "react";


const slides = [
  {
    id: 1,
    image: "/hero-slider/hero-sliderimage-1.jpg",
    alt: "Beautiful plant collection",
    title: "New Perfect Plant Collection",
    subtitle: "New Arrival",
  },
  {
    id: 2,
    image: "/hero-slider/hero-sliderimage-2.jpg",
    alt: "Beautiful indoor plants",
    title: "Bring Nature Into Your Home",
    subtitle: "Discover Our Collection",
  },
];

const HeroSlider = () => {

  const [year , setYear] = useState<number | null>(null)

useEffect(() => {
  setYear(new Date().getFullYear());
}, []);

  return (
    <section className="w-full">
      <Swiper
        spaceBetween={30}
        effect="fade"
        pagination={{ clickable: true }}
        modules={[EffectFade, Pagination]}
        className="mySwiper w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-100 overflow-hidden sm:h-125 lg:h-150">
              {/* Background Image */}
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={slide.id === 1}
                sizes="100vw"
                className="object-cover"
              />

             
              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto flex flex-col items-start px-6 sm:px-10 lg:px-16">
                  <span className="mb-4 font-lora text-sm font-bold text-gray-400 sm:text-base">
                    {slide.subtitle} 2026
                  </span>

                  <h1 className="mb-6 max-w-[320px] font-lora text-3xl font-bold leading-tight sm:max-w-lg sm:text-4xl lg:text-6xl">
                    {slide.title}
                  </h1>

                  <MainButton className="cursor-pointer">
                    Shop Now
                  </MainButton>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSlider;
