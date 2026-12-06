"use client";

import Image from "next/image";
import { FormatBadge } from "@/app/components/product/FormatBadge";
import { buttonClasses } from "@/app/ui/button";
import { ArrowRight, Calendar, Cart, User, Users } from "@/app/ui/icons";
import { discountPercent, formatDate, formatEuro } from "@/app/lib/format";
import { getCategoryLabel } from "@/app/lib/products";
import { useCatalog } from "@/app/context/CatalogContext";
import type { Product } from "@/app/lib/types";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart } = useCatalog();
  const discount = discountPercent(
    product.priceOriginal,
    product.priceDiscount,
  );
  const meta =
    product.kind === "test"
      ? {
          icon: <Users className="h-4 w-4" aria-hidden="true" />,
          text: product.ageRange,
        }
      : {
          icon: <Calendar className="h-4 w-4" aria-hidden="true" />,
          text: `Inizia il ${formatDate(product.startDate)}`,
        };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl focus-within:-translate-y-1 focus-within:shadow-xl">
      <div className="relative aspect-4/3 overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/50 via-ink/5 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <FormatBadge format={product.format} />
          {discount > 0 && (
            <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-xs font-extrabold text-primary shadow-sm ring-1 ring-primary/10">
              -{discount}%
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[0.7rem] font-bold uppercase tracking-wide text-primary">
          {getCategoryLabel(product.category)}
        </span>
        <h3 className="mt-2 text-lg font-bold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
          <User
            className="h-4 w-4 shrink-0 text-slate-400"
            aria-hidden="true"
          />
          <span className="truncate">{product.author}</span>
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
          <span className="text-slate-400">{meta.icon}</span>
          {meta.text}
        </p>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-500">
          {product.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end gap-x-2 gap-y-0.5">
            <span className="text-2xl font-extrabold leading-none text-primary">
              {formatEuro(product.priceDiscount)}
            </span>
            <span className="text-sm text-slate-500 line-through">
              {formatEuro(product.priceOriginal)}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            IVA inclusa ·{" "}
            {product.kind === "corso" ? product.duration : "kit completo"}
          </p>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              className={buttonClasses("primary", "md", "flex-1")}
            >
              Scopri di più
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => addToCart(product)}
              aria-label={`Aggiungi ${product.name} al carrello`}
              className={buttonClasses("outline", "sm")}
            >
              <Cart className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
