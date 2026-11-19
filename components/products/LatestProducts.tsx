"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ProductDetails from "@/components/products/ProductDetails";
import type { Product } from "@/lib/types";

import "swiper/css";
import "swiper/css/navigation";

const LatestProducts = () => {
  const plants = useQuery(api.latestProducts.get);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-lora font-semibold uppercase tracking-wider text-secondary">
          Our collection
        </p>
        <h2 className="font-lora text-3xl font-semibold text-gray-900">
          Latest Products
        </h2>
      </div>

      {plants === undefined ? (
        <p className="py-12 text-center text-gray-500" role="status">
          Loading plants...
        </p>
      ) : plants.length === 0 ? (
        <p className="py-12 text-center text-gray-500">
          No plants are available yet.
        </p>
      ) : (
        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          className="pb-12!"
        >
          {plants.map((plant) => (
            <SwiperSlide key={plant._id}>
              <div className="overflow-hidden bg-white rounded-xl border border-gray-200">
                {/* Image Box */}
                <div className="relative aspect-4/3 bg-gray-100 group overflow-hidden">
                  <Image
                    src={plant.imageUrl}
                    alt={plant.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(plant)}
                    aria-label={`View details for ${plant.name}`}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 font-inter text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    View Details
                  </button>
                </div>
                {/* Text Box */}
                <div className="space-y-3 p-4">
                  <div>
                    <p className="text-xs font-medium text-secondary">
                      {plant.category}
                    </p>
                    <h3 className="mt-1 font-montserrat text-lg font-semibold text-gray-900">
                      {plant.name}
                    </h3>
                    <p className="text-sm italic font text-gray-500">
                      {plant.scientificName}
                    </p>
                  </div>

                  <p className="line-clamp-2 font-inter text-sm leading-6 text-gray-600">
                    {plant.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                    <p className="font-semibold font-inter text-gray-900">
                      ${plant.price.toFixed(2)}
                    </p>

                    <p
                      className={
                        plant.isAvailable
                          ? "text-sm text-secondary"
                          : "text-sm text-gray-500"
                      }
                    >
                      {plant.isAvailable ? "Available" : "Unavailable"}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <ProductDetails
        product={selectedProduct}
        open={selectedProduct !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null);
        }}
      />
    </section>
  );
};

export default LatestProducts;
