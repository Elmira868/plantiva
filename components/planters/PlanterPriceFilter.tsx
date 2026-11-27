
"use client";

import { useState } from "react";
import { SlidersHorizontal, RotateCcw } from "lucide-react";

interface PlanterPriceFilterProps {
  minPrice: number;
  maxPrice: number;
  onFilterChange: (min: number, max: number) => void;
}

const PlanterPriceFilter = ({
  minPrice,
  maxPrice,
  onFilterChange,
}: PlanterPriceFilterProps) => {
  const [minValue, setMinValue] = useState(minPrice);
  const [maxValue, setMaxValue] = useState(maxPrice);

  const handleApply = () => {
    const min = Math.max(minPrice, Math.min(Number(minValue), maxPrice));
    const max = Math.max(min, Math.min(Number(maxValue), maxPrice));

    setMinValue(min);
    setMaxValue(max);

    onFilterChange(min, max);
  };

  const handleReset = () => {
    setMinValue(minPrice);
    setMaxValue(maxPrice);
    onFilterChange(minPrice, maxPrice);
  };

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      {/* Header */}
      <div className="mb-5 flex items-center gap-2">
        <SlidersHorizontal size={19} className="text-secondary" />

        <h3 className="font-montserrat text-sm font-semibold text-gray-900">
          Filter by Price
        </h3>
      </div>

      {/* Price Inputs */}
      <div className="space-y-4">
        <div>
          <label
            htmlFor="min-price"
            className="mb-2 block text-xs font-inter text-gray-500"
          >
            Minimum Price ($)
          </label>

          <input
            id="min-price"
            type="number"
            min={minPrice}
            max={maxPrice}
            value={minValue}
            onChange={(e) => setMinValue(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-inter outline-none transition focus:border-secondary"
          />
        </div>

        <div>
          <label
            htmlFor="max-price"
            className="mb-2 block text-xs font-inter text-gray-500"
          >
            Maximum Price ($)
          </label>

          <input
            id="max-price"
            type="number"
            min={minPrice}
            max={maxPrice}
            value={maxValue}
            onChange={(e) => setMaxValue(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-inter outline-none transition focus:border-secondary"
          />
        </div>

        {/* Apply Button */}
        <button
          type="button"
          onClick={handleApply}
          className="w-full rounded-lg bg-secondary py-2.5 text-sm font-medium font-inter text-white transition hover:opacity-90"
        >
          Apply Filter
        </button>

        {/* Reset Button */}
        <button
          type="button"
          onClick={handleReset}
          className="flex w-full items-center justify-center gap-2 py-1 text-xs font-inter text-gray-500 transition hover:text-gray-900"
        >
          <RotateCcw size={13} />
          Reset Filter
        </button>
      </div>
    </div>
  );
};

export default PlanterPriceFilter;
