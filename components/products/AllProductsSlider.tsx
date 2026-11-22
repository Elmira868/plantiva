"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Pagination, Navigation } from "swiper/modules";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

import PlantCard from "@/components/plants/PlantCard";

import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";

const AllProductsSlider = () => {
  const plants = useQuery(api.plants.getAllPlants);

  if (plants === undefined) return null;
  if (plants.length === 0) return null;

  return (
    <section className="w-full min-w-0">
      <h1 className="text-center text-primary font-lora font-semibold text-xl md:text-2xl lg:text-4xl my-4 md:mt-8 lg:my-10">
        All Products
      </h1>
      <Swiper
        modules={[Grid, Pagination, Navigation]}
        slidesPerView={2}
        grid={{
          rows: 2,
          fill: "row",
        }}
        spaceBetween={12}
        pagination={{
          clickable: true,
        }}
        navigation
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 16,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 24,
          },
        }}
        className="all-products-swiper pb-12"
      >
        {plants.map((plant) => (
          <SwiperSlide key={plant._id} className="h-auto">
            <PlantCard plant={plant} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default AllProductsSlider;
