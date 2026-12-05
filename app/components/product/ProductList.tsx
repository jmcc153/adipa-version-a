"use client";

import { useCatalog } from "@/app/context/CatalogContext";
import { ProductCard } from "@/app/components/product/ProductCard";

export function ProductList() {
  const { filteredProducts } = useCatalog();

  if (filteredProducts.length === 0) {
    return (
      <p className="p-4 text-sm text-ink/70">
        Nessun prodotto corrisponde ai filtri selezionati.
      </p>
    );
  }

  return (
    <div className="grid gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredProducts.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index === 0}
        />
      ))}
    </div>
  );
}
