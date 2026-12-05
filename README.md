# Giunti Psychometrics — Catalog Landing (Version A)

Next.js (App Router) + Tailwind CSS + TypeScript implementation of the Giunti
Psychometrics Italy catalog landing for tests and training courses.

## Stack and versions

| Tool        | Version  |
| ----------- | -------- |
| Node.js     | 26.13.1  |
| pnpm        | 12.23.0  |
| Next.js     | 16.5.0   |
| React       | 19.3.1   |
| Tailwind CSS| 4.3.3    |
| TypeScript  | 5 (strict) |
| Zod         | 4.6.7    |

Any Node.js 20+ works.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
pnpm build
pnpm start
```

## Features

- **Header**: logo, primary navigation, search that filters the grid by name, a
  visual-only "Accedi" button, a cart button with item count, and a
  mobile/tablet sidebar with Escape-to-close and scroll lock.
- **Hero**: gradient background, short description, and catalog/contact CTAs.
- **Product grid**: 3 columns on desktop, 2 on tablet, 1 on mobile. Each card
  shows image, name, author, age range (tests) or start date (courses),
  original and discounted price in Italian euro format (e.g. `1.250,00 €`),
  format badge, and an add-to-cart action.
- **Category filter**: "Tutti" plus four categories, filtered client-side
  without reloading.
- **Cart drawer**: shows added items, quantities, per-line and total price, a
  remove action, and a visual-only "Vai al checkout" button.
- **Resources**: informational section with guide/webinar/support cards.
- **Contact form**: name (min 2), email (valid format), and message (min 10),
  validated client-side with Zod, visible field errors, and a success state.
- **Accessibility**: semantic landmarks, labels, `aria-*` attributes, keyboard
  support, and descriptive image `alt` text.

## Project structure

```
app/
  components/
    cart/       CartDrawer
    layout/     Header, Footer
    product/    ProductCard, ProductList, FormatBadge
    sections/   Hero, CatalogSection, ResourcesSection, ContactSection
  context/      CatalogContext (filters + cart global state)
  lib/          products data, types, formatters, cn helper
  ui/           button, inputs, icons, filters
  layout.tsx
  page.tsx
  globals.css
```

## Assumptions and improvements

- Product data is fictional (no real test names or protected material): 11
  products across 4 categories, stored as typed constants in `app/lib/products.ts`.
- Images are placeholders from `picsum.photos`, allow-listed in
  `next.config.ts` via `images.remotePatterns`.
- The cart and checkout are demonstration-only; there is no backend or payment
  flow.
- The contact form validates on the client and simulates a successful submit;
  there is no backend endpoint.
- "Accedi" is visual only, as required by the brief.
- Extras beyond the brief: a functional cart drawer and a resources section.
