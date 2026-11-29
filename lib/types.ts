import type { Doc } from "@/convex/_generated/dataModel";

export type PlantProduct = Doc<"plants">;
export type PlanterProduct = Doc<"planters">;
export type Product = PlantProduct | PlanterProduct;
