"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { CategoryId, Product } from "../lib/types";
import { products } from "../lib/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CatalogContextValue {
  query: string;
  setQuery: Dispatch<SetStateAction<string>>;
  category: CategoryId | "all";
  setCategory: Dispatch<SetStateAction<CategoryId | "all">>;
  filteredProducts: Product[];
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(
  undefined,
);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory =
        category === "all" || product.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const addToCart = useCallback((product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((current) =>
      current.filter((item) => item.product.id !== productId),
    );
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setCart((current) => {
      if (quantity <= 0) {
        return current.filter((item) => item.product.id !== productId);
      }

      return current.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      );
    });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.product.priceDiscount * item.quantity,
        0,
      ),
    [cart],
  );

  const value = useMemo<CatalogContextValue>(
    () => ({
      query,
      setQuery,
      category,
      setCategory,
      filteredProducts,
      cart,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      setQuantity,
    }),
    [
      query,
      category,
      filteredProducts,
      cart,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      setQuantity,
    ],
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const context = useContext(CatalogContext);

  if (context === undefined) {
    throw new Error("useCatalog must be used within a CatalogProvider");
  }

  return context;
}
