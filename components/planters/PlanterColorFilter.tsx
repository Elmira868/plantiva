
"use client";

import { Check } from "lucide-react";

const COLORS = [
  { name: "White", value: "white", hex: "#FFFFFF" },
  { name: "Black", value: "black", hex: "#171717" },
  { name: "Gray", value: "gray", hex: "#9CA3AF" },
  { name: "Beige", value: "beige", hex: "#D6C3A5" },
  { name: "Brown", value: "brown", hex: "#8B5E3C" },
  { name: "Green", value: "green", hex: "#527A55" },
  { name: "Pink", value: "pink", hex: "#E9A6B0" },
];

interface PlanterColorFilterProps {
  selectedColors: string[];
  onColorChange: (colors: string[]) => void;
}

const PlanterColorFilter = ({
  selectedColors,
  onColorChange,
}: PlanterColorFilterProps) => {
  const toggleColor = (color: string) => {
    if (selectedColors.includes(color)) {
      onColorChange(selectedColors.filter((item) => item !== color));
    } else {
      onColorChange([...selectedColors, color]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Color</h3>

        {selectedColors.length > 0 && (
          <button
            onClick={() => onColorChange([])}
            className="text-sm text-gray-500 hover:text-black"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {COLORS.map((color) => {
          const isSelected = selectedColors.includes(color.value);

          return (
            <button
              key={color.value}
              type="button"
              title={color.name}
              aria-label={color.name}
              aria-pressed={isSelected}
              onClick={() => toggleColor(color.value)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                isSelected
                  ? "border-black ring-2 ring-black ring-offset-2"
                  : "border-gray-200 hover:scale-110"
              }`}
              style={{ backgroundColor: color.hex }}
            >
              {isSelected && (
                <Check
                  size={16}
                  className={
                    color.value === "white" || color.value === "beige"
                      ? "text-black"
                      : "text-white"
                  }
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PlanterColorFilter;
