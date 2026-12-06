"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/app/ui/button";
import { Cart, Close, Menu, User } from "@/app/ui/icons";
import { Input } from "@/app/ui/inputs";
import { CartDrawer } from "@/app/components/cart/CartDrawer";
import { useCatalog } from "@/app/context/CatalogContext";
import type { CategoryId } from "@/app/lib/types";

const navLinks: {
  href: string;
  label: string;
  category?: CategoryId | "all";
}[] = [
  { href: "#catalogo", label: "Test", category: "all" },
  { href: "#catalogo", label: "Formazione", category: "formazione" },
  { href: "#risorse", label: "Risorse" },
  { href: "#contatti", label: "Contatti" },
];

const desktopLink =
  "rounded-2xl px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-white hover:text-primary";

const mobileLink =
  "rounded-xl px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-white hover:text-primary";

export const Header = () => {
  const { query, setQuery, cartCount, setCategory } = useCatalog();
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = menuRef.current;
    const trigger = menuTriggerRef.current;

    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    const frame = requestAnimationFrame(() => {
      const [first] = focusables();
      (first ?? panel)?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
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
      trigger?.focus();
    };
  }, [open]);

  const cartBadge = cartCount > 0 && (
    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
      {cartCount}
    </span>
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-ink/10 bg-secondary">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
          <a
            href="#top"
            aria-label="Giunti Psychometrics"
            className="flex shrink-0 flex-col"
          >
            <span className="text-base font-semibold leading-none text-primary sm:text-lg">
              Giunti
            </span>
            <span className="text-base font-semibold leading-none text-primary sm:text-lg">
              Psychometrics
            </span>
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden flex-1 items-center justify-center gap-1 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={desktopLink}
                onClick={() => link.category && setCategory(link.category)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden w-56 shrink-0 lg:block">
            <Input
              type="search"
              placeholder="Cerca..."
              aria-label="Cerca"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <Button
            type="button"
            className="hidden items-center gap-2 text-sm lg:inline-flex"
          >
            <User className="h-4 w-4" aria-hidden="true" />
            Accedi
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => setCartOpen(true)}
            aria-label="Apri il carrello"
            className="relative hidden items-center text-sm lg:inline-flex"
          >
            {cartBadge}
            <Cart className="h-5 w-5 text-ink" aria-hidden="true" />
          </Button>

          <div className="flex shrink-0 gap-1 lg:hidden">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCartOpen(true)}
              aria-label="Apri il carrello"
              className="relative items-center text-sm"
            >
              {cartBadge}
              <Cart className="h-5 w-5 text-ink" aria-hidden="true" />
            </Button>
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Apri il menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink transition-colors hover:bg-ink/10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        ref={menuRef}
        id="mobile-menu"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col gap-6 overflow-y-auto bg-secondary p-6 shadow-2xl outline-none transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-primary">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Chiudi il menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink transition-colors hover:bg-ink/10"
          >
            <Close className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <Input
          type="search"
          placeholder="Cerca..."
          aria-label="Cerca"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <nav aria-label="Navigazione mobile" className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                if (link.category) setCategory(link.category);
                setOpen(false);
              }}
              className={mobileLink}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          type="button"
          className="mt-auto flex w-full items-center justify-center gap-2 text-sm"
        >
          <User className="h-4 w-4" aria-hidden="true" />
          Accedi
        </Button>
      </aside>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};
