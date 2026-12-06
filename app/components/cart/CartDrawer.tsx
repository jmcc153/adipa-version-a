"use client";

import { useEffect, useRef } from "react";
import { useCatalog } from "@/app/context/CatalogContext";
import { buttonClasses } from "@/app/ui/button";
import { Close, Minus, Plus, Trash } from "@/app/ui/icons";
import { formatEuro } from "@/app/lib/format";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, cartCount, cartTotal, removeFromCart, setQuantity } =
    useCatalog();
  const panelRef = useRef<HTMLElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;

    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    // Move focus into the dialog when it opens.
    const frame = requestAnimationFrame(() => {
      const [first] = focusables();
      (first ?? panel)?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        panel?.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus?.();
    };
  }, [open]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-ink/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Carrello"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-80 max-w-[90vw] flex-col bg-secondary shadow-2xl outline-none transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="text-lg font-semibold text-ink">
            Carrello
            {cartCount > 0 && (
              <span className="ml-1 text-sm font-normal text-ink/70">
                ({cartCount})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi il carrello"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink transition-colors hover:bg-ink/10"
          >
            <Close className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <p className="text-sm text-ink/70">Il carrello è vuoto.</p>
          ) : (
            <ul className="flex flex-col gap-5">
              {cart.map((item) => (
                <li key={item.product.id} className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">
                      {item.product.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      aria-label={`Rimuovi ${item.product.name} dal carrello`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink/70 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-xs text-ink/70">
                    {formatEuro(item.product.priceDiscount)} cad.
                  </p>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center rounded-lg border border-ink/15">
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity(item.product.id, item.quantity - 1)
                        }
                        aria-label={`Diminuisci la quantità di ${item.product.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-l-lg text-ink transition-colors hover:bg-ink/5"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        aria-live="polite"
                        className="w-8 text-center text-sm font-semibold text-ink"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity(item.product.id, item.quantity + 1)
                        }
                        aria-label={`Aumenta la quantità di ${item.product.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-r-lg text-ink transition-colors hover:bg-ink/5"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-primary">
                      {formatEuro(
                        item.product.priceDiscount * item.quantity,
                      )}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-ink/10 px-5 py-4">
          <div className="flex items-center justify-between text-sm font-semibold text-ink">
            <span>Totale</span>
            <span className="text-lg font-extrabold text-primary">
              {formatEuro(cartTotal)}
            </span>
          </div>
          <button
            type="button"
            disabled={cart.length === 0}
            className={buttonClasses("primary", "md", "mt-4 w-full")}
          >
            Vai al checkout
          </button>
          <p className="mt-2 text-center text-xs text-ink/70">
            Checkout dimostrativo
          </p>
        </div>
      </aside>
    </>
  );
}
