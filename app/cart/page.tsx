"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import MainButton from "@/components/shared/Button";
import { useCart } from "@/lib/cart-context";

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

export default function CartPage() {
  const { items, isReady, updateQuantity, removeItem, clearCart } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (!isReady) {
    return (
      <main className="mx-auto min-h-[50vh] w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500" role="status">
          Loading your cart...
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-[50vh] w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-secondary">
            Your selection
          </p>
          <h1 className="text-3xl font-semibold text-gray-900">Shopping Cart</h1>
          <p className="mt-2 text-sm text-gray-500">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>
        {items.length > 0 && (
          <Button
            variant="ghost"
            onClick={clearCart}
            className="text-gray-500 hover:text-red-600"
          >
            <Trash2 aria-hidden="true" />
            Clear cart
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <section className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
          <span className="mb-5 flex size-16 items-center justify-center rounded-full bg-green-50 text-green-700">
            <ShoppingBag size={28} aria-hidden="true" />
          </span>
          <h2 className="text-xl font-semibold text-gray-900">
            Your cart is empty
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
            Find a plant you love and it will be waiting for you here.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-secondary px-5 text-sm font-medium text-white transition hover:bg-primary"
          >
            Continue shopping
          </Link>
        </section>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section aria-label="Cart items" className="divide-y divide-gray-100">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-wrap gap-4 py-5 first:pt-0 sm:flex-nowrap sm:gap-6"
              >
                <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:size-28">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-gray-900">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      {formatPrice(item.price)} each
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="mt-2 -ml-2 text-gray-500 hover:text-red-600"
                    >
                      <Trash2 aria-hidden="true" />
                      Remove
                    </Button>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="flex items-center rounded-lg border border-gray-200">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() =>
                          item.quantity === 1
                            ? removeItem(item.id)
                            : updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus aria-hidden="true" />
                      </Button>
                      <span
                        aria-live="polite"
                        aria-label={`Quantity ${item.quantity}`}
                        className="min-w-9 text-center text-sm font-medium tabular-nums"
                      >
                        {item.quantity}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus aria-hidden="true" />
                      </Button>
                    </div>
                    <p className="min-w-24 text-right font-semibold tabular-nums text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            <Link
              href="/"
              className="mt-5 inline-flex text-sm font-medium text-green-800 hover:text-green-700"
            >
              Continue shopping
            </Link>
          </section>

          <aside className="rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Order summary
            </h2>
            <div className="mt-5 space-y-3 border-b border-gray-200 pb-5 text-sm">
              <div className="flex justify-between gap-4 text-gray-600">
                <span>Subtotal ({itemCount} items)</span>
                <span className="font-medium tabular-nums text-gray-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between gap-4 text-gray-600">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <div className="flex justify-between gap-4 py-5 font-semibold text-gray-900">
              <span>Estimated total</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <MainButton type="button" disabled className="w-full">
              Checkout unavailable
            </MainButton>
            <p className="mt-3 text-center text-xs leading-5 text-gray-500">
              Online checkout will be available once order and payment services
              are connected.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}
