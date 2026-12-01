"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import PlantCard from "../plants/PlantCard";

type Props = {
  slug?: string;
};

const CategoryProducts = ({ slug }: Props) => {
  const plants = useQuery(
    api.plants.getPlantsByCategory,
    slug ? { category: slug } : {},
  );

  // Loading
  if (plants === undefined) {
    return <p className="mt-10 text-gray-500">Loading plants...</p>;
  }

  // Empty state
  if (plants.length === 0) {
    return (
      <p className="mt-10 text-gray-500">No plants found in this category.</p>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {plants.map((plant) => (
        <PlantCard key={plant._id} plant={plant} />
      ))}
    </div>
  );
};

export default CategoryProducts;
