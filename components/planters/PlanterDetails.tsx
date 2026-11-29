
"use client";

import Image from "next/image";
import type { Doc } from "@/convex/_generated/dataModel";
import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface PlanterDetailsProps {
  planter: Doc<"planters">;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PlanterDetails = ({
  planter,
  open,
  onOpenChange,
}: PlanterDetailsProps) => {

const [added, setAdded] = useState(false);
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <div className="grid gap-6 sm:grid-cols-2">

          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-xl">
            <Image
              src={planter.imageUrl}
              alt={planter.name}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <DialogHeader>
              <DialogTitle className="font-montserrat text-xl">
                {planter.name}
              </DialogTitle>

              <DialogDescription>
                {planter.material} · {planter.size}
              </DialogDescription>
            </DialogHeader>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              {planter.description}
            </p>

            <div className="mt-5 space-y-3 text-sm">
              <p>
                <span className="font-semibold">Material:</span>{" "}
                {planter.material}
              </p>

              <p>
                <span className="font-semibold">Size:</span>{" "}
                {planter.size}
              </p>

              <p>
                <span className="font-semibold">Color:</span>{" "}
                {planter.color}
              </p>

              <p>
                <span className="font-semibold">Availability:</span>{" "}
                {planter.isAvailable ? "In Stock" : "Out of Stock"}
              </p>
            </div>

            <p className="mt-auto pt-6 text-xl font-semibold">
              ${planter.price}
            </p>

                        {/* Add to Cart Button */}
<button
  type="button"
  disabled={!planter.isAvailable || added}
  onClick={() => setAdded(true)}
  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50"
>
  {added ? (
    <>
      <Check size={18} />
      Added to Cart
    </>
  ) : (
    <>
      <ShoppingCart size={18} />
      {planter.isAvailable ? "Add to Cart" : "Out of Stock"}
    </>
  )}
</button>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlanterDetails;
