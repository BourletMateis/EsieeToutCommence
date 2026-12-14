"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LIENS = [
  { href: "#modules", label: "Modules" },
  { href: "#profils", label: "Profils" },
  { href: "#etablissements", label: "Établissements" },
];

const OMBRE_CARTE =
  "0 1px 0 rgba(15,23,42,0.06), 0 10px 30px rgba(15,23,42,0.06)";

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
    <header className="sticky top-4 z-50 px-4 md:top-6 md:px-6">
      {/* Carte blanche flottante, meme materiau que les cartes du login.
          Rayon 2xl: panneau interne a la page, selon l'echelle documentee
          dans page.tsx. */}
      <div
        className="mx-auto max-w-[1400px] rounded-2xl border border-[#E2E8F0] bg-white/95 backdrop-blur-md"
        style={{ boxShadow: OMBRE_CARTE }}
      >
        <div className="flex h-16 items-center justify-between pr-2 pl-5 md:pr-3 md:pl-6">
          <Link
            href="/presentation"
            className="font-heading inline-flex min-h-11 items-center gap-2.5 text-[17px] font-bold tracking-tight text-[#1E293B]"
          >
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-lg bg-[#0F172A]"
            >
              <span className="size-2 rounded-full bg-[#00A3E0]" />
            </span>
            EsieeToutCommence
          </Link>

          {/* Hauteur 44px et non 40: minimum recommande pour une cible
              tactile, la barre reste sous le plafond de 80px. */}
          <nav className="hidden items-center gap-1 md:flex">
            {LIENS.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                className="inline-flex h-11 items-center rounded-lg px-3.5 text-[14px] font-medium text-[#5c6b80] transition-colors hover:bg-[#F1F5F9] hover:text-[#1E293B] focus-visible:ring-3 focus-visible:ring-[#0471a6]/30 focus-visible:outline-none"
              >
                {lien.label}
              </Link>
            ))}
            <Link
              href="/faq"
              className="inline-flex h-11 items-center rounded-lg px-3.5 text-[14px] font-medium text-[#5c6b80] transition-colors hover:bg-[#F1F5F9] hover:text-[#1E293B] focus-visible:ring-3 focus-visible:ring-[#0471a6]/30 focus-visible:outline-none"
            >
              FAQ
            </Link>
            <Link
              href="/auth/login"
              className="ml-2 inline-flex h-11 items-center rounded-lg bg-[#0471a6] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#035c88] focus-visible:ring-3 focus-visible:ring-[#0471a6]/30 focus-visible:outline-none active:translate-y-px"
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
            className="inline-flex size-11 items-center justify-center rounded-lg text-[#1E293B] transition-colors hover:bg-[#F1F5F9] focus-visible:ring-3 focus-visible:ring-[#0471a6]/30 focus-visible:outline-none md:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
                  menuOuvert ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
                  menuOuvert ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>

        {menuOuvert && (
          <div
            id="menu-mobile"
            className="border-t border-[#E2E8F0] px-3 pt-2 pb-3 md:hidden"
          >
            <nav className="flex flex-col">
              {[...LIENS, { href: "/faq", label: "FAQ" }].map((lien) => (
                <Link
                  key={lien.href}
                  href={lien.href}
                  onClick={() => setMenuOuvert(false)}
                  className="inline-flex min-h-12 items-center rounded-lg px-3 text-[15px] font-medium text-[#1E293B] transition-colors hover:bg-[#F1F5F9]"
                >
                  {lien.label}
                </Link>
              ))}
              <Link
                href="/auth/login"
                onClick={() => setMenuOuvert(false)}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-lg bg-[#0471a6] px-5 text-[14px] font-bold text-white active:translate-y-px"
              >
                Se connecter
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
