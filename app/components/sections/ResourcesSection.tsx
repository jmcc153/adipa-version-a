import type { ComponentType, SVGProps } from "react";
import { ArrowRight, Brain, ShieldCheck, Sparkles } from "@/app/ui/icons";

type IconProps = SVGProps<SVGSVGElement>;

interface Resource {
  icon: ComponentType<IconProps>;
  title: string;
  description: string;
}

const resources: Resource[] = [
  {
    icon: Brain,
    title: "Guide pratiche",
    description:
      "Approfondimenti sull'uso degli strumenti di valutazione nella pratica clinica e scolastica.",
  },
  {
    icon: Sparkles,
    title: "Webinar e formazione",
    description:
      "Incontri con esperti su novità normative, interpretazione dei risultati e casi applicativi.",
  },
  {
    icon: ShieldCheck,
    title: "FAQ e supporto",
    description:
      "Risposte rapide su ordini, licenze d'uso e somministrazione dei test.",
  },
];

export function ResourcesSection() {
  return (
    <section id="risorse" className="bg-secondary py-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-ink">Risorse</h2>
          <p className="mt-2 text-sm text-ink/70">
            Materiali, guide e incontri per i professionisti che usano i nostri
            strumenti ogni giorno.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <article
                key={resource.title}
                className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  {resource.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {resource.description}
                </p>
                <a
                  href="#contatti"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Scopri di più
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
