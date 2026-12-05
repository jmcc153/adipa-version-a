import { Filters } from "@/app/ui/filters";
import { ProductList } from "../product/ProductList";

export function CatalogSection() {
  return (
    <section
      id="catalogo"
      className="mx-auto flex w-full max-w-7xl flex-col gap-8 py-16"
    >
      <div className="flex flex-col gap-4 p-4">
        <h2 className="text-3xl font-semibold text-ink">
          Catalogo prodotti e formazione
        </h2>
        <p className="text-sm text-ink/70">
          Seleziona una disciplina o cerca per nome per individuare lo strumento
          più adatto al tuo contesto.
        </p>
      </div>
      <Filters />
      <ProductList />
    </section>
  );
}
