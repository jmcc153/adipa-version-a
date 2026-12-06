"use client";

import { categories } from "@/app/lib/products";
import { useCatalog } from "@/app/context/CatalogContext";
import type { CategoryId } from "@/app/lib/types";

type FilterOption = { id: CategoryId | "all"; label: string };

const options: FilterOption[] = [
  { id: "all", label: "Tutti" },
  ...categories.map((category) => ({
    id: category.id,
    label: category.label,
  })),
];

export function Filters() {
  const { category, setCategory, filteredProducts } = useCatalog();

  return (
    <div className="flex flex-col gap-3 px-4">
      <h2 className="sr-only">Filtra per categoria</h2>
      <div
        role="group"
        aria-label="Filtra per categoria"
        className="flex items-center gap-2 overflow-x-auto py-2"
      >
        {options.map((option) => {
          const active = category === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setCategory(option.id)}
              aria-pressed={active}
              className={`whitespace-nowrap cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                active
                  ? "border-primary bg-primary text-white"
                  : "border-primary/30 bg-white text-ink hover:border-primary hover:text-primary"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span className="text-sm text-ink/70" role="status" aria-live="polite">
        risultati: {filteredProducts?.length}
      </span>
    </div>
  );
}
