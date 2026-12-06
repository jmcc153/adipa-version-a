import type { Metadata } from "next";
import { Lato } from "next/font/google";

import "./globals.css";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { CatalogProvider } from "./context/CatalogContext";
import { Suspense } from "react";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Giunti Psychometrics Italia | Test psicometrici e formazione",
  description:
    "Test psicometrici, corsi accreditati e risorse per clinici, scuole e organizzazioni. Valutazione psicologica e formazione per professionisti.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${latoFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Vai al contenuto
        </a>
        <CatalogProvider>
          <Header />
          {children}
          <Suspense fallback={<div></div>}>
            <Footer />
          </Suspense>
        </CatalogProvider>
      </body>
    </html>
  );
}
