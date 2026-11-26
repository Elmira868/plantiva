

"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

const ShoppingCard = () => {
  const { items, isReady } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label={
        isReady
          ? `Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
          : "Shopping cart"
      }
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-green-50 hover:text-green-700"
    >
      <ShoppingBag size={21} aria-hidden="true" />
      {itemCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-green-700 px-1 text-[10px] font-semibold text-white"
        >
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </Link>
  );
};

export default ShoppingCard;