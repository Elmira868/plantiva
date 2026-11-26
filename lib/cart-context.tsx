"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/types";

const CART_STORAGE_KEY = "plantiva-cart-v1";
const EMPTY_CART = "[]";
const cartListeners = new Set<() => void>();
let memorySnapshot: string | null = null;

export type CartItem = {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isReady: boolean;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.imageUrl === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function readCart(): CartItem[] {
  try {
    const storedCart = getCartSnapshot();
    if (storedCart === null) return [];

    const parsed: unknown = JSON.parse(storedCart);
    if (Array.isArray(parsed) && parsed.every(isCartItem)) return parsed;

    console.error("Saved cart data is invalid and could not be restored.");
  } catch (error) {
    console.error("Could not read the saved cart.", error);
  }

  return [];
}

function getCartSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  if (memorySnapshot !== null) return memorySnapshot;

  try {
    return window.localStorage.getItem(CART_STORAGE_KEY) ?? EMPTY_CART;
  } catch (error) {
    console.error("Could not access the saved cart.", error);
    return EMPTY_CART;
  }
}

function getServerSnapshot() {
  return null;
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== CART_STORAGE_KEY && event.key !== null) return;
    memorySnapshot = null;
    cartListeners.forEach((notify) => notify());
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function saveCart(items: CartItem[]) {
  memorySnapshot = JSON.stringify(items);
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, memorySnapshot);
  } catch (error) {
    console.error("Could not save the cart.", error);
  }
  cartListeners.forEach((listener) => listener());
}

export function CartProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerSnapshot,
  );
  const items = useMemo(() => (snapshot === null ? [] : readCart()), [snapshot]);
  const isReady = snapshot !== null;

  const addItem = (product: Product, quantity = 1) => {
    if (!product.isAvailable) {
      throw new Error("Unavailable products cannot be added to the cart.");
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError("Cart quantity must be a positive integer.");
    }

    const currentItems = readCart();
    const existingItem = currentItems.find((item) => item.id === product._id);

    if (existingItem) {
      saveCart(
        currentItems.map((item) =>
          item.id === product._id
            ? {
                ...item,
                name: product.name,
                imageUrl: product.imageUrl,
                price: product.price,
                quantity: item.quantity + quantity,
              }
            : item,
        ),
      );
    } else {
      saveCart([
        ...currentItems,
        {
          id: product._id,
          name: product.name,
          imageUrl: product.imageUrl,
          price: product.price,
          quantity,
        },
      ]);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError("Cart quantity must be a positive integer.");
    }

    saveCart(
      readCart().map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
  };

  const removeItem = (id: string) => {
    saveCart(readCart().filter((item) => item.id !== id));
  };

  const clearCart = () => saveCart([]);

  return (
    <CartContext.Provider
      value={{ items, isReady, addItem, updateQuantity, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return cart;
}
