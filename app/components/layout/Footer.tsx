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
        <p className="text-xl font-semibold text-white">
          Giunti Psychometrics
        </p>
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
        <div className="flex items-center gap-2">
          <a
            href="#"
            aria-label="LinkedIn Giunti Psychometrics"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-secondary transition-colors hover:bg-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <LinkedIn className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#"
            aria-label="YouTube Giunti Psychometrics"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-secondary transition-colors hover:bg-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <YouTube className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#"
            aria-label="Instagram Giunti Psychometrics"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-secondary transition-colors hover:bg-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#"
            aria-label="Facebook Giunti Psychometrics"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-secondary transition-colors hover:bg-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Facebook className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <hr className="mb-4 border-secondary/30" />
      <p className="text-center text-sm text-secondary">
        &copy; {currentYear} Giunti Psychometrics S.r.l. | P.IVA 07367670481 ·
        Giunti Psychometrics Italia S.r.l.,
      </p>
      <p className="text-center text-sm text-secondary">
        tutti i diritti riservati Responsabile della Protezione dei Dati (Art.
        37 del REG UE 2016/679) Avv. Victoria Parise privacy@giuntipsy.com
      </p>
    </footer>
  );
}
