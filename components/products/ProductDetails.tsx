
"use client";

import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

import type { Product } from "@/lib/types";
import MainButton from "../shared/Button";

type ProductDetailsProps = {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ProductDetails({
  product,
  open,
  onOpenChange,
}: ProductDetailsProps) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] sm:max-w-3xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6">

        {/* Header */}
        <DialogHeader className="text-left">
          <DialogTitle className="font-heading text-xl sm:text-2xl font-bold">
            {product.name}
          </DialogTitle>
        </DialogHeader>

        {/* Product Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-2">

          {/* Product Image */}
          <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col gap-5">

            {/* Price */}
            <div>
              <p className="text-sm text-gray-500 mb-1">
                Price
              </p>

              <h3 className="font-inter font-bold text-2xl text-green-secondary">
                ${product.price.toFixed(2)}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-600 leading-7">
              {product.description}
            </p>

            <Separator />

            {/* Add To Cart */}
            <div className="flex flex-col gap-3">
              <label
                htmlFor="product-quantity"
                className="text-sm font-medium"
              >
                Quantity
              </label>

              <Input
                id="product-quantity"
                type="number"
                min="1"
                defaultValue="1"
                className="w-full sm:max-w-28"
              />

              <MainButton>
                Add To Cart
              </MainButton>
            </div>

            <Separator />

            {/* Scientific Name */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-gray-900">
                Scientific Name
              </h3>

              <p className="text-sm text-gray-500 italic">
                {product.scientificName}
              </p>
            </div>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
