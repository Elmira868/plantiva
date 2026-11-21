
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Doc } from "@/convex/_generated/dataModel";
import ProductDetails from "../products/ProductDetails";
import { EyeIcon } from "lucide-react";

type PlantCardProps = {
  plant: Doc<"plants">;
};

const PlantCard = ({ plant }: PlantCardProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const href = `/plants/${plant.slug}`;

  return (
    <>
      <article className="group flex min-w-0 flex-col rounded-2xl bg-white p-2 ring-1 ring-stone-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-900/10 sm:rounded-3xl sm:p-2.5">
        {/* Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-stone-100 sm:rounded-2xl">
          <Link
            href={href}
            aria-label={`View ${plant.name}`}
            className="absolute inset-0 z-0"
          >
            <Image
              src={plant.imageUrl}
              alt={plant.name}
              fill
              sizes="
                (max-width: 480px) 50vw,
                (max-width: 768px) 33vw,
                (max-width: 1280px) 25vw,
                20vw
              "
              className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                !plant.isAvailable
                  ? "opacity-60 saturate-50"
                  : ""
              }`}
            />
          </Link>

          {/* Out of Stock */}
          {!plant.isAvailable && (
            <span className="absolute left-1.5 top-1.5 z-10 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[9px] font-medium text-stone-600 shadow-sm backdrop-blur-sm sm:left-3 sm:top-3 sm:px-3 sm:text-[11px]">
              <span className="size-1.5 rounded-full bg-stone-400" />
              Out of Stock
            </span>
          )}

          {/* Quick View */}
          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            aria-label={`Quick view ${plant.name}`}
            className="absolute bottom-2 right-2 z-10 flex size-8 items-center justify-center rounded-full bg-white/95 text-primary shadow-md transition-all hover:bg-secondary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-90 sm:bottom-3 sm:right-3 sm:size-10 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
          >
            <EyeIcon className="size-4 sm:size-[18px]" />
          </button>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col px-0.5 pb-1 pt-2.5 sm:px-1.5 sm:pt-4">
          {plant.category && (
            <p className="truncate text-[9px] font-inter font-medium uppercase tracking-wider text-emerald-700/80 sm:text-xs sm:tracking-[0.14em]">
              {plant.category}
            </p>
          )}

          <div className="mt-1 flex min-w-0 flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <h3 className="min-w-0 truncate text-xs font-semibold text-stone-800 sm:text-sm lg:text-base">
              <Link
                href={href}
                className="font-montserrat transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {plant.name}
              </Link>
            </h3>

            <p
              className={`w-fit shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums sm:px-2.5 sm:text-xs lg:text-sm ${
                plant.isAvailable
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-stone-100 text-stone-400 line-through"
              }`}
            >
              ${plant.price}
            </p>
          </div>
        </div>
      </article>

      <ProductDetails
        product={plant}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </>
  );
};

export default PlantCard;
