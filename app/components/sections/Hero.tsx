import { ArrowRight } from "@/app/ui/icons";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-linear-to-br from-[#0a2a52] via-primary to-[#1b6bb0] text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07] bg-primary bg-linear-[111deg] from-primary from-0% via-ink via-48% to-accent to-100% bg-size-[28px_28px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-secondary ring-1 ring-white/15">
            Giunti Psychometrics Italia
          </span>

          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Valutazione psicologica e formazione per professionisti
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            Test psicometrici, corsi accreditati e risorse per clinici, scuole e
            organizzazioni. Qualità scientifica italiana, al servizio del tuo
            lavoro quotidiano.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Esplora il catalogo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contatti"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Parla con noi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
