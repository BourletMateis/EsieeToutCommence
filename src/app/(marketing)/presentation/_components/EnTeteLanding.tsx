"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Barre large: trois entrees seulement, la demo passant par le bouton plein.
   Le menu deroulant reprend les cinq entrees de la maquette. */
const LIENS_BARRE = [
  { href: "#acteurs", label: "Utilisateurs" },
  { href: "#etablissements", label: "Établissements" },
  { href: "#faq", label: "FAQ" },
];

const LIENS_MENU = [
  { href: "#acteurs", label: "Utilisateurs" },
  { href: "#etablissements", label: "Établissements" },
  { href: "#mise-en-route", label: "Mise en route" },
  { href: "#faq", label: "FAQ" },
  { href: "#demo", label: "Demander une démo" },
];

/**
 * En-tete colle en haut de la page de presentation.
 *
 * Le menu deroulant remplace la navigation sous 860px, seuil ou les trois
 * liens ne tiennent plus a cote du logo et des deux boutons.
 */
export function EnTeteLanding() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  useEffect(() => {
    if (!menuOuvert) return;

    const fermerSurEchap = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOuvert(false);
    };
    window.addEventListener("keydown", fermerSurEchap);
    return () => window.removeEventListener("keydown", fermerSurEchap);
  }, [menuOuvert]);

  const barre =
    "block h-0.5 w-[18px] rounded-lg bg-[#0F2340] transition-[transform,opacity] duration-200";

  return (
    <header className="sticky top-0 z-30 border-b border-[#E1E8F2] bg-white/95 backdrop-blur-[8px]">
      <div className="mx-auto flex max-w-[1400px] flex-nowrap items-center gap-3 px-4 py-3 sm:gap-[18px] sm:px-8 sm:py-3.5">
        <Link
          href="#haut"
          className="flex min-h-11 flex-none items-center overflow-hidden text-[16px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-[#0F2340] sm:text-[20px]"
        >
          Esiee<span className="text-[#1A5FD0]">ToutCommence</span>
        </Link>

        <nav className="hidden min-w-0 flex-auto flex-nowrap justify-center gap-5 min-[860px]:flex">
          {LIENS_BARRE.map((lien) => (
            <Link
              key={lien.label}
              href={lien.href}
              className="flex min-h-11 items-center text-[15px] font-medium whitespace-nowrap text-[#3E4E68] transition-colors hover:text-[#1A5FD0]"
            >
              {lien.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOuvert((ouvert) => !ouvert)}
          aria-expanded={menuOuvert}
          aria-controls="menu-landing"
          aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="ml-auto flex size-11 flex-none flex-col items-center justify-center gap-[5px] rounded-lg border border-[#C9D6E8] bg-white focus-visible:ring-3 focus-visible:ring-[#1A5FD0]/30 focus-visible:outline-none min-[860px]:hidden"
        >
          <span
            aria-hidden="true"
            className={`${barre} ${menuOuvert ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            aria-hidden="true"
            className={`${barre} ${menuOuvert ? "opacity-0" : ""}`}
          />
          <span
            aria-hidden="true"
            className={`${barre} ${menuOuvert ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>

        {/* Sous 480px le bouton plein ne tient plus a cote du logo et du
            burger: l'appel a l'action passe alors par le menu deroulant. */}
        <div className="flex flex-none gap-3">
          <Link
            href="/auth/login"
            className="hidden min-h-11 items-center rounded-lg border border-[#C9D6E8] px-5 text-[15px] font-semibold text-[#1A5FD0] transition-colors hover:border-[#1A5FD0] hover:bg-[#F3F7FC] min-[720px]:flex"
          >
            Se connecter
          </Link>
          <Link
            href="#demo"
            className="hidden min-h-11 items-center rounded-lg bg-[#1A5FD0] px-4 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#14479E] min-[480px]:flex sm:px-5 sm:text-[15px]"
          >
            Demander une démo
          </Link>
        </div>
      </div>

      {menuOuvert ? (
        <div
          id="menu-landing"
          className="om-panel flex flex-col border-t border-[#E1E8F2] bg-white px-5 pt-2.5 pb-[18px] min-[860px]:hidden"
        >
          {LIENS_MENU.map((lien) => (
            <Link
              key={lien.label}
              href={lien.href}
              onClick={() => setMenuOuvert(false)}
              className="flex min-h-13 items-center border-b border-[#EDF2F8] text-[17px] font-semibold text-[#0F2340] transition-colors hover:text-[#1A5FD0]"
            >
              {lien.label}
            </Link>
          ))}
          <Link
            href="/auth/login"
            onClick={() => setMenuOuvert(false)}
            className="mt-3.5 flex min-h-12 items-center justify-center rounded-lg border border-[#C9D6E8] text-[16px] font-semibold text-[#1A5FD0]"
          >
            Se connecter
          </Link>
        </div>
      ) : null}
    </header>
  );
}
