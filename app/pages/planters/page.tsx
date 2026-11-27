
"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

import PlanterFilters from "@/components/planters/PlanterFilters";
import PlanterGrid from "@/components/planters/PlanterGrid";
import PlanterToolbar from "@/components/planters/PlanterToolbar";
import PlanterPagination from "@/components/planters/PlanterPagination";
import MobileFilterDrawer from "@/components/planters/MobileFilterDrawer";

const PRODUCTS_PER_PAGE = 5;

const PlantersPage = () => {
  // Fetch all planters from Convex
  const planters = useQuery(api.planters.getAllPlanters);

  // Manage filter states
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{
    min: number;
    max: number;
  } | null>(null);

  // Manage pagination and mobile filter states
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Calculate the minimum and maximum product prices
  const { minPrice, maxPrice } = useMemo(() => {
    if (!planters || planters.length === 0) {
      return { minPrice: 0, maxPrice: 0 };
    }

    const prices = planters.map((planter) => planter.price);

    return {
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
    };
  }, [planters]);

  // Filter products by price and color
  const filteredPlanters = useMemo(() => {
    if (!planters) return [];

    const min = priceRange?.min ?? minPrice;
    const max = priceRange?.max ?? maxPrice;

    return planters.filter((planter) => {
      const matchesPrice =
        planter.price >= min && planter.price <= max;

      const matchesColor =
        selectedColors.length === 0 ||
        selectedColors.includes(planter.color.toLowerCase());

      return matchesPrice && matchesColor;
    });
  }, [planters, priceRange, selectedColors, minPrice, maxPrice]);

  // Calculate the total number of pages
  const totalPages = Math.ceil(
    filteredPlanters.length / PRODUCTS_PER_PAGE
  );

  // Keep the current page within the valid range
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Prevent background scrolling when the mobile filter is open
  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  // Calculate the starting index for the current page
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  // Get products for the current page
  const currentPlanters = filteredPlanters.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  // Count the active filters
  const activeFilterCount =
    selectedColors.length + (priceRange ? 1 : 0);

  // Handle price filter changes
  const handlePriceChange = (min: number, max: number) => {
    setPriceRange({ min, max });
    setCurrentPage(1);
  };

  // Handle color filter changes
  const handleColorChange = (colors: string[]) => {
    setSelectedColors(colors);
    setCurrentPage(1);
  };

  // Reset all active filters
  const handleClearFilters = () => {
    setSelectedColors([]);
    setPriceRange(null);
    setCurrentPage(1);
  };

  // Navigate between pages and scroll to the top
  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Display a loading state while fetching products
  if (planters === undefined) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading planters...
        </p>
      </div>
    );
  }

  // Display an empty state when no products are available
  if (planters.length === 0) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <p className="text-gray-500">
          No planters found.
        </p>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">

      {/* Page Header */}
      <header className="mb-8 text-center sm:mb-12">
        <p className="mb-3 font-inter text-xs font-medium uppercase tracking-[0.25em] text-gray-500">
          Find Your Perfect Match
        </p>

        <h1 className="font-lora text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          Pots & Planters
        </h1>

        <p className="mx-auto mt-4 max-w-xl font-inter text-sm leading-7 text-gray-500 sm:text-base">
          Discover beautiful pots and planters designed to bring
          nature and style into your living space.
        </p>
      </header>

      {/* Main Content Layout */}
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[17rem_minmax(0,1fr)]">

        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block">
          <div className="mt-40 rounded-2xl border border-gray-100 bg-white p-6">

            <h2 className="mb-6 font-montserrat text-sm font-semibold text-gray-900">
              Filters
            </h2>

            <PlanterFilters
              minPrice={minPrice}
              maxPrice={maxPrice}
              selectedColors={selectedColors}
              onPriceChange={handlePriceChange}
              onColorChange={handleColorChange}
            />

          </div>
        </aside>

        {/* Products Section */}
        <section className="min-w-0">

          {/* Product Toolbar */}
          <PlanterToolbar
            totalProducts={filteredPlanters.length}
            startIndex={startIndex}
            productsPerPage={PRODUCTS_PER_PAGE}
            activeFilterCount={activeFilterCount}
            onOpenFilters={() => setFiltersOpen(true)}
          />

          {/* Product Grid */}
          <PlanterGrid
            planters={currentPlanters}
            activeFilterCount={activeFilterCount}
            onClearFilters={handleClearFilters}
          />

          {/* Pagination */}
          <PlanterPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
          />

        </section>
      </div>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        totalProducts={filteredPlanters.length}
      >
        <PlanterFilters
          minPrice={minPrice}
          maxPrice={maxPrice}
          selectedColors={selectedColors}
          onPriceChange={handlePriceChange}
          onColorChange={handleColorChange}
        />
      </MobileFilterDrawer>

    </main>
  );
};

export default PlantersPage;
