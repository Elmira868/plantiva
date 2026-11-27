
import type { ReactNode } from "react";
import { X } from "lucide-react";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  totalProducts: number;
}

const MobileFilterDrawer = ({
  isOpen,
  onClose,
  children,
  totalProducts,
}: MobileFilterDrawerProps) => {
  // Do not render the drawer when it is closed
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
    >

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Filter Drawer */}
      <div className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-white shadow-xl">

        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="font-montserrat text-base font-semibold text-gray-900">
            Filters
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="flex size-9 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Filter Options */}
        <div className="overflow-y-auto px-5 py-6">
          {children}
        </div>

        {/* Apply Filters Button */}
        <div className="border-t border-gray-100 p-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-full bg-secondary py-3 font-inter text-sm font-medium text-white"
          >
            Show {totalProducts} products
          </button>
        </div>

      </div>
    </div>
  );
};

export default MobileFilterDrawer;
