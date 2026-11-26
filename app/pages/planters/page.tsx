
"use client";

import { useState } from "react";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const PRODUCTS_PER_PAGE = 10;

const PlantersPage = () => {
  const planters = useQuery(api.planters.getAllPlanters);
  const [currentPage, setCurrentPage] = useState(1);

  if (planters === undefined) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-sm text-gray-500">Loading planters...</p>
      </div>
    );
  }

  if (planters.length === 0) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-gray-500">No planters found.</p>
      </div>
    );
  }

  const totalPages = Math.ceil(planters.length / PRODUCTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentPlanters = planters.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="mb-10 text-center sm:mb-14">
        <p className="mb-3 text-xs  font-medium font-inter uppercase tracking-[0.25em] text-gray-500">
          Find Your Perfect Match
        </p>

        <h1 className="text-3xl font-semibold font-lora tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          Pots & Planters
        </h1>

        <p className="mx-auto mt-4 max-w-xl font-inter text-sm leading-7 text-gray-500 sm:text-base">
          Discover beautiful pots and planters designed to bring
          nature and style into your living space.
        </p>
      </div>

      {/* Products Count */}
      <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
        <p className="text-sm font-medium font-inter text-gray-700">
          All Planters
          <span className="ml-2 text-gray-400">
            ({planters.length} products)
          </span>
        </p>

        <p className="text-xs font-inter text-gray-500">
          Showing {startIndex + 1}-
          {Math.min(startIndex + PRODUCTS_PER_PAGE, planters.length)}
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {currentPlanters.map((planter) => (
          <div key={planter._id} className="group min-w-0">
            {/* Image */}
            <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={planter.imageUrl}
                alt={planter.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {!planter.isAvailable && (
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-gray-600 sm:left-3 sm:top-3 sm:text-xs">
                  Out of Stock
                </span>
              )}

              <button
                type="button"
                disabled={!planter.isAvailable}
                aria-label={`View ${planter.name}`}
                className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-secondary text-white shadow-sm transition-all hover:bg-white hover:text-secondary cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:size-10"
              >
                <ArrowUpRight size={18} />
              </button>
            </div>

            {/* Details */}
            <div className="pt-4">
              <h2 className="mb-2 text-sm font-montserrat font-medium leading-6 text-gray-900 sm:text-base">
                {planter.name}
              </h2>

              <p className="text-xs text-gray-500 sm:text-sm font-inter">
                {planter.material} · {planter.size}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-sm font-semibold font-inter text-gray-900 sm:text-base">
                  ${planter.price}
                </p>

                <span className="text-xs text-gray-400 font-inter">
                  {planter.color}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="flex size-9 items-center justify-center rounded-full border border-gray-200 text-secondary transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-label={`Page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`size-9 rounded-full text-sm transition ${
                  currentPage === page
                    ? "bg-secondary text-white"
                    : "text-secondary hover:bg-white"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="flex size-9 items-center justify-center rounded-full border border-gray-200 text-secondary transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </main>
  );
};

export default PlantersPage;
