
import { SlidersHorizontal } from "lucide-react";

interface PlanterToolbarProps {
  totalProducts: number;
  startIndex: number;
  productsPerPage: number;
  activeFilterCount: number;
  onOpenFilters: () => void;
}

const PlanterToolbar = ({
  totalProducts,
  startIndex,
  productsPerPage,
  activeFilterCount,
  onOpenFilters,
}: PlanterToolbarProps) => {
  return (
    <div className="mb-6 flex items-center justify-between gap-3 border-b border-gray-200 pb-4">

      {/* Product Count */}
      <div className="min-w-0">
        <p className="font-inter text-sm font-medium text-gray-800">
          All Planters

          <span className="ml-2 text-gray-400">
            ({totalProducts})
          </span>
        </p>

        {/* Display the current product range */}
        {totalProducts > 0 && (
          <p className="mt-0.5 font-inter text-xs text-gray-500">
            Showing {startIndex + 1}–
            {Math.min(
              startIndex + productsPerPage,
              totalProducts
            )}{" "}
            of {totalProducts}
          </p>
        )}
      </div>

      {/* Mobile Filter Button */}
      <button
        type="button"
        onClick={onOpenFilters}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gray-200 px-4 py-2 font-inter text-sm text-gray-800 transition hover:bg-gray-50 lg:hidden"
      >
        <SlidersHorizontal size={16} />

        Filters

        {/* Show the number of active filters */}
        {activeFilterCount > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-secondary text-[11px] text-white">
            {activeFilterCount}
          </span>
        )}
      </button>

    </div>
  );
};

export default PlanterToolbar;
