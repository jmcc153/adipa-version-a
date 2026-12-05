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
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundColor: "#1B4F8A",
            backgroundImage:
              "linear-gradient(111deg,rgba(27, 79, 138, 1) 0%, rgba(15, 45, 82, 1) 48%, rgba(14, 165, 233, 1) 100%)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-28">
        <div>
          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            Preparati per il 2027!
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Test psicologici e corsi di formazione per professionisti, con report
            interpretativi inclusi e assistenza dedicata.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

        <div>
          <div className="flex flex-col gap-2 rounded-3xl bg-white/5 p-8 ring-1 ring-white/15 backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">
              Promozione
            </p>
            <p className="text-5xl font-extrabold leading-none sm:text-6xl lg:text-7xl">
              -30%
            </p>
            <p className="text-2xl sm:text-3xl lg:text-4xl">
              sui materiali a consumo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
