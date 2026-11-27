
import type { Doc } from "@/convex/_generated/dataModel";
import PlanterCard from "./PlanterCard";

interface PlanterGridProps {
  planters: Doc<"planters">[];
  activeFilterCount: number;
  onClearFilters: () => void;
}

const PlanterGrid = ({
  planters,
  activeFilterCount,
  onClearFilters,
}: PlanterGridProps) => {
  // Display an empty state when no products match the filters
  if (planters.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 px-4 text-center">
        <p className="font-montserrat text-sm font-medium text-gray-800">
          No planters found
        </p>

        <p className="mt-2 font-inter text-xs text-gray-500">
          Try adjusting your price range or selected colors.
        </p>

        {/* Reset all active filters */}
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 rounded-full border border-gray-200 px-4 py-2 font-inter text-xs text-gray-800 transition hover:bg-gray-50"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:gap-x-6">
      {planters.map((planter) => (
        <PlanterCard key={planter._id} planter={planter} />
      ))}
    </div>
  );
};

export default PlanterGrid;
