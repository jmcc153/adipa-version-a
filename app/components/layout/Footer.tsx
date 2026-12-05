import { Button } from "@/app/ui/button";
import { Facebook, Instagram, LinkedIn, YouTube } from "@/app/ui/icons";
import { io } from "next/cache";

export async function Footer() {
  await io();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: "#catalogo", label: "Test" },
    { href: "#catalogo", label: "Formazione" },
    { href: "#risorse", label: "Risorse" },
    { href: "#contatti", label: "Contatti" },
  ];

  return (
    <footer className="bg-primary border-t border-ink py-2 box-border">
      <div className="flex flex-col items-start justify-between lg:items-center gap-2 lg:flex-row mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-xl font-semibold text-white">
          Giunti Psychometrics
        </h1>
        <nav className="lg:flex justify-center grid grid-cols-2 grid-rows-2 gap-2 w-full lg:flex-row lg:gap-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-2xl px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-2  items-center">
          <a
            href="#"
            aria-label="linkedin Giunti Psychometrics"
            className="flex shrink-0 flex-col  "
          >
            <Button variant="outline" className="rounded-full p-2 bg-accent/20">
              <LinkedIn
                className="w-4 h-4  text-secondary"
                aria-hidden="true"
              />
            </Button>
          </a>
          <a
            href="#"
            aria-label="youtube Giunti Psychometrics"
            className="flex shrink-0 flex-col  "
          >
            <Button variant="outline" className="rounded-full p-2 bg-accent/20">
              <YouTube className="w-4 h-4  text-secondary" aria-hidden="true" />
            </Button>
          </a>
          <a
            href="#"
            aria-label="instagram Giunti Psychometrics"
            className="flex shrink-0 flex-col  "
          >
            <Button variant="outline" className="rounded-full p-2 bg-accent/20">
              <Instagram
                className="w-4 h-4  text-secondary"
                aria-hidden="true"
              />
            </Button>
          </a>
          <a
            href="#"
            aria-label="facebook Giunti Psychometrics"
            className="flex shrink-0 flex-col  "
          >
            <Button variant="outline" className="rounded-full p-2 bg-accent/20">
              <Facebook
                className="w-4 h-4  text-secondary"
                aria-hidden="true"
              />
            </Button>
          </a>
        </div>
      </div>
      <hr className="mb-4 border-secondary/30" />
      <p className="text-center text-sm text-secondary/50">
        &copy; {currentYear} Giunti Psychometrics S.r.l. | P.IVA 07367670481 ·
        Giunti Psychometrics Italia S.r.l.,
      </p>
      <p className="text-center text-sm text-secondary/50">
        tutti i diritti riservati Responsabile della Protezione dei Dati (Art.
        37 del REG UE 2016/679) Avv. Victoria Parise privacy@giuntipsy.com
      </p>
    </footer>
  );
}
