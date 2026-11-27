
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Doc } from "@/convex/_generated/dataModel";

interface PlanterCardProps {
  planter: Doc<"planters">;
}

const PlanterCard = ({ planter }: PlanterCardProps) => {
  return (
    <article className="group min-w-0">

      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={planter.imageUrl}
          alt={planter.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
            !planter.isAvailable ? "opacity-70" : ""
          }`}
        />

        {/* Availability Status */}
        {!planter.isAvailable && (
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-gray-600 sm:left-3 sm:top-3 sm:text-xs">
            Out of Stock
          </span>
        )}

        {/* Product Action Button */}
        <button
          type="button"
          disabled={!planter.isAvailable}
          aria-label={`View ${planter.name}`}
          className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-full bg-secondary text-white shadow-sm transition-all hover:bg-white hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:bottom-3 sm:right-3 sm:size-10"
        >
          <ArrowUpRight size={18} />
        </button>
      </div>

      {/* Product Details */}
      <div className="pt-3 sm:pt-4">
        <h2 className="line-clamp-2 min-h-10 font-montserrat text-sm font-medium leading-5 text-gray-900 sm:min-h-12 sm:text-base sm:leading-6">
          {planter.name}
        </h2>

        <p className="mt-1 truncate font-inter text-xs text-gray-500 sm:text-sm">
          {planter.material} · {planter.size}
        </p>

        {/* Product Price and Color */}
        <div className="mt-2 flex items-center justify-between gap-2 sm:mt-3">
          <p className="font-inter text-sm font-semibold text-gray-900 sm:text-base">
            ${planter.price}
          </p>

          <span className="truncate font-inter text-xs capitalize text-gray-400">
            {planter.color}
          </span>
        </div>
      </div>

    </article>
  );
};

export default PlanterCard;
