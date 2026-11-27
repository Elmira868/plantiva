
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PlanterPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PlanterPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PlanterPaginationProps) => {
  // Hide pagination when there is only one page
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex items-center justify-center gap-2"
    >

      {/* Previous Page Button */}
      <button
        type="button"
        onClick={() =>
          onPageChange(Math.max(1, currentPage - 1))
        }
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-secondary transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Compact Pagination for Mobile */}
      <span className="px-3 font-inter text-sm text-gray-600 sm:hidden">
        {currentPage} / {totalPages}
      </span>

      {/* Numbered Pagination for Larger Screens */}
      <div className="hidden items-center gap-1 sm:flex">
        {Array.from(
          { length: totalPages },
          (_, index) => index + 1
        ).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`Page ${page}`}
            aria-current={
              currentPage === page ? "page" : undefined
            }
            className={`size-9 rounded-full text-sm transition ${
              currentPage === page
                ? "bg-secondary text-white"
                : "text-secondary hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next Page Button */}
      <button
        type="button"
        onClick={() =>
          onPageChange(Math.min(totalPages, currentPage + 1))
        }
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-secondary transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>

    </nav>
  );
};

export default PlanterPagination;

