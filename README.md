# Giunti Psychometrics — Landing Page de Catálogo (Versión A)

Implementación con Next.js (App Router), Tailwind CSS y TypeScript de la landing page del catálogo de tests y cursos de formación para Giunti Psychometrics Italia.

## Stack y versiones

| Herramienta  | Versión      |
| ------------ | ------------ |
| Node.js      | 26.13.1      |
| pnpm         | 12.23.0      |
| Next.js      | 16.5.0       |
| React        | 19.3.1       |
| Tailwind CSS | 4.3.3        |
| TypeScript   | 5 (estricto) |
| Zod          | 4.6.7        |

> **Nota:** Funciona con cualquier versión de Node.js 20 o superior.

## Requisitos previos e instalación de pnpm

Este proyecto utiliza **pnpm** como gestor de paquetes obligatorio (`pnpm-lock.yaml`). Si aún no lo tienes instalado en tu sistema, puedes habilitarlo de cualquiera de estas formas:

1. **Con Corepack (incluido en Node.js):**

   ```bash
   corepack enable
   corepack prepare pnpm@latest --activate
   ```

2. **Con npm de forma global:**
   ```bash
   npm install -g pnpm
   ```

Verifica que se instaló correctamente ejecutando:

```bash
pnpm -v
```

## Primeros pasos (Entorno de desarrollo)

1. Instala las dependencias del proyecto utilizando `pnpm`:

   ```bash
   pnpm install
   ```

2. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Compilación para producción

```bash
pnpm build
pnpm start
```

## Características principales

- **Header:** Logo, navegación principal, buscador que filtra la cuadrícula por nombre, botón visual "Accedi", botón de carrito con contador de artículos y menú lateral móvil/tablet con cierre mediante tecla `Escape` y bloqueo de scroll.
- **Hero:** Fondo con degradado, descripción breve y llamadas a la acción (CTA) hacia el catálogo y contacto.
- **Cuadrícula de productos:** Diseño responsivo de 3 columnas en escritorio, 2 en tablet y 1 en móvil. Cada tarjeta muestra imagen, nombre, autor, rango de edad (tests) o fecha de inicio (cursos), precio original y con descuento en formato euro italiano (ej. `1.250,00 €`), etiqueta de formato y botón para añadir al carrito.
- **Filtro por categorías:** Opción "Tutti" más cuatro categorías, filtradas del lado del cliente sin recargar la página.
- **Carrito lateral (Drawer):** Muestra los artículos añadidos, cantidades, subtotal por línea, precio total, opción para eliminar productos y botón visual "Vai al checkout".
- **Recursos:** Sección informativa con tarjetas de guías, webinars y soporte.
- **Formulario de contacto:** Campos de nombre (mínimo 2 caracteres), correo electrónico (formato válido) y mensaje (mínimo 10 caracteres), validados en el cliente con Zod, con mensajes de error visibles por campo y estado de confirmación de envío.
- **Accesibilidad:** Etiquetas semánticas, `labels`, atributos `aria-*`, navegación por teclado y textos alternativos (`alt`) descriptivos en las imágenes.

## Estructura del proyecto

```text
app/
  components/
    cart/       CartDrawer
    layout/     Header, Footer
    product/    ProductCard, ProductList, FormatBadge
    sections/   Hero, CatalogSection, ResourcesSection, ContactSection
  context/      CatalogContext (estado global de filtros y carrito)
  lib/          Datos de productos, tipos, formateadores y helper cn
  ui/           Button, inputs, iconos y filtros
  layout.tsx
  page.tsx
  globals.css
```

## Supuestos y mejoras realizadas

- **Datos ficticios:** Para evitar el uso de nombres de tests reales o material protegido, se incluyeron 11 productos distribuidos en 4 categorías, almacenados como constantes tipadas en `app/lib/products.ts`.
- **Imágenes:** Se utilizan marcadores de posición desde `picsum.photos`, configurados en `next.config.ts` mediante `images.remotePatterns`.
- **Extras fuera del alcance inicial:** Se añadieron un carrito lateral funcional mucho más rápido que la página de referencia al aumentar y disminuir la cantidad de un producto.
