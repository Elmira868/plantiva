
"use client";

import { FormEvent, useEffect, useState } from "react";
import { useQuery } from "convex/react";
import { Search } from "lucide-react";

import { api } from "@/convex/_generated/api";
import type { Doc } from "@/convex/_generated/dataModel";
import { Input } from "@/components/ui/input";
import MainButton from "@/components/shared/Button";
import ProductDetails from "@/components/products/ProductDetails";

const PlantSearch = () => {
  // Search input value
  const [searchText, setSearchText] = useState("");

  // Debounced search value
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Dropdown visibility
  const [isOpen, setIsOpen] = useState(false);

  // Selected plant
  const [selectedPlant, setSelectedPlant] =
    useState<Doc<"plants"> | null>(null);

  const normalizedSearch = searchText.trim();

  // Debounce search
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(normalizedSearch);
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [normalizedSearch]);

  // Fetch plants from Convex
  const plants = useQuery(
    api.plants.searchPlants,
    debouncedSearch.length >= 2
      ? { searchText: debouncedSearch }
      : "skip",
  );

  // Handle form submission
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setDebouncedSearch(normalizedSearch);
    setIsOpen(true);
  };

  const showResults = isOpen && normalizedSearch.length >= 2;

  return (
    <>
      <form
        role="search"
        onSubmit={handleSubmit}
        className="relative flex items-center"
      >
        <Input
          type="search"
          value={searchText}
          onChange={(event) => {
            setSearchText(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setIsOpen(false);
            }
          }}
          placeholder="Search plants..."
          aria-label="Search plants"
          aria-autocomplete="list"
          aria-expanded={showResults}
          aria-controls="plant-search-results"
          className="h-11 rounded-full border-gray-200 bg-gray-50 pr-24 pl-4 text-sm focus-visible:ring-accent"
        />

        <MainButton
          type="submit"
          className="absolute right-1 top-1/2 flex h-9 -translate-y-1/2 items-center gap-2 rounded-full px-4"
        >
          <Search size={16} aria-hidden="true" />
          <span>Search</span>
        </MainButton>

        {showResults && (
          <ul
            id="plant-search-results"
            role="listbox"
            aria-label="Plant search results"
            className="absolute inset-x-0 top-full z-50 mt-2 max-h-96 overflow-y-auto rounded-2xl border border-stone-200 bg-white p-2 shadow-xl"
          >
            {debouncedSearch !== normalizedSearch ||
            plants === undefined ? (
              <li className="px-3 py-4 text-sm text-stone-500" role="status">
                Searching plants...
              </li>
            ) : plants.length === 0 ? (
              <li className="px-3 py-4 text-sm text-stone-500">
                No plants found.
              </li>
            ) : (
              plants.map((plant) => (
                <li key={plant._id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => {
                      setSelectedPlant(plant);
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-green-50 focus-visible:bg-green-50 focus-visible:outline-none"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-stone-900">
                        {plant.name}
                      </span>

                      <span className="block truncate text-xs italic text-stone-500">
                        {plant.scientificName}
                      </span>
                    </span>

                    <span className="shrink-0 text-sm font-semibold text-primary">
                      ${plant.price}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </form>

      <ProductDetails
        product={selectedPlant}
        open={selectedPlant !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedPlant(null);
          }
        }}
      />
    </>
  );
};

export default PlantSearch;
