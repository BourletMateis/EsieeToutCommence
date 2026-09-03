"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LIENS = [
  { href: "#emargement", label: "Émargement" },
  { href: "#modules", label: "Modules" },
  { href: "#profils", label: "Profils" },
];

export function LandingNav() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  /* Le menu mobile est un calque plein écran: on bloque le scroll derrière. */
  useEffect(() => {
    if (!menuOuvert) return;

    const overflowInitial = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fermerSurEchap = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOuvert(false);
    };
    window.addEventListener("keydown", fermerSurEchap);

    return () => {
      document.body.style.overflow = overflowInitial;
      window.removeEventListener("keydown", fermerSurEchap);
    };
  }, [menuOuvert]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link
          href="/presentation"
          className="font-heading inline-flex min-h-11 items-center text-base font-semibold tracking-tight"
        >
          EsieeToutCommence
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LIENS.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {lien.label}
            </Link>
          ))}
          <Link
            href="/auth/login"
            className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px"
          >
            Se connecter
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOuvert((ouvert) => !ouvert)}
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:hidden"
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 block h-px w-5 bg-foreground transition-transform duration-200 ${
                menuOuvert ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-5 bg-foreground transition-transform duration-200 ${
                menuOuvert ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {menuOuvert && (
        <div
          id="menu-mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <nav className="mx-auto flex max-w-[1400px] flex-col px-6 py-2">
            {LIENS.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                onClick={() => setMenuOuvert(false)}
                className="border-b border-border py-4 text-base transition-colors hover:text-primary"
              >
                {lien.label}
              </Link>
            ))}
            <Link
              href="/auth/login"
              onClick={() => setMenuOuvert(false)}
              className="mt-4 mb-4 inline-flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground active:translate-y-px"
            >
              Se connecter
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
