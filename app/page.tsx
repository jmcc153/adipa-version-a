import { Hero } from "./components/sections/Hero";
import { CatalogSection } from "./components/sections/CatalogSection";
import { ResourcesSection } from "./components/sections/ResourcesSection";
import { ContactSection } from "./components/sections/ContactSection";

export default function Home() {
  return (
    <main id="contenuto" className="flex w-full flex-1 flex-col">
      <Hero />
      <CatalogSection />
      <ResourcesSection />
      <ContactSection />
    </main>
  );
}
