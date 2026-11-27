
import PlanterPriceFilter from "./PlanterPriceFilter";
import PlanterColorFilter from "./PlanterColorFilter";

interface PlanterFiltersProps {
  minPrice: number;
  maxPrice: number;
  selectedColors: string[];
  onPriceChange: (min: number, max: number) => void;
  onColorChange: (colors: string[]) => void;
}

const PlanterFilters = ({
  minPrice,
  maxPrice,
  selectedColors,
  onPriceChange,
  onColorChange,
}: PlanterFiltersProps) => {
  return (
    <div className="space-y-8">

      {/* Price Filter */}
      <PlanterPriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        onFilterChange={onPriceChange}
      />

      <div className="border-t border-gray-100" />

      {/* Color Filter */}
      <PlanterColorFilter
        selectedColors={selectedColors}
        onColorChange={onColorChange}
      />

    </div>
  );
};

export default PlanterFilters;
