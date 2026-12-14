"use client";

import Link from "next/link";
import { useState } from "react";

import { ECRANS } from "./EcransProduit";
import { PROFILS } from "./profils";

/* Le secretariat est decrit sur la page dediee mais absent des onglets:
   six onglets tiennent sur une ligne, sept debordent. */
const ONGLETS = PROFILS.filter((profil) => profil.surAccueil);

/**
 * Selecteur de profil de la page d'accueil: un onglet, un resume, et l'ecran
 * reel du produit pour ce profil.
 */
export function EcransRoles() {
  const [actif, setActif] = useState(ONGLETS[0].id);
  const profil = ONGLETS.find((p) => p.id === actif) ?? ONGLETS[0];
  const Ecran = ECRANS[profil.id];

  return (
    <>
      {/* Mobile: une grille reguliere a deux colonnes. Les six libelles vont
          de 76 a 228 px de large, un `flex-wrap` les cassait en trois lignes
          d'inegales longueurs. A partir de `sm`, la ligne libre reprend. */}
      <div
        role="tablist"
        className="mb-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {ONGLETS.map((p) => {
          const selectionne = p.id === actif;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={selectionne}
              onClick={() => setActif(p.id)}
              className={`min-h-11 cursor-pointer rounded-lg border px-3 text-center text-[14px] font-semibold transition-colors sm:px-[18px] sm:text-[15px] ${
                selectionne
                  ? "border-[#1A5FD0] bg-[#1A5FD0] text-white"
                  : "border-[#C9D6E8] bg-white text-[#0F2340] hover:border-[#1A5FD0] hover:text-[#1A5FD0]"
              }`}
            >
              {p.nom}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-stretch gap-8">
        <div className="flex min-w-0 flex-1 basis-[300px] flex-col justify-center">
          <div className="mb-3 text-[clamp(22px,2.2vw,28px)] font-extrabold tracking-[-0.02em]">
            {profil.nom}
          </div>
          <p className="mb-5 max-w-[30em] text-[17px] leading-[1.55] text-[#3E4E68]">
            {profil.resume}
          </p>
          <Link
            href={`/presentation/profils#${profil.id}`}
            className="inline-flex min-h-11 items-center gap-2.5 text-[16px] font-semibold text-[#1A5FD0] hover:text-[#14479E]"
          >
            Toutes ses fonctionnalités <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Hauteur plancher sur le CONTENEUR seulement: elle stabilise la
            section (le panneau passait de 202 a 312 px selon l'onglet) sans
            etirer la carte, qui garde sa taille naturelle et reste en haut. */}
        <div className="min-w-0 flex-1 basis-[480px] sm:min-h-[320px]">
          {/* La cle force le remontage: l'animation d'entree rejoue a chaque
              changement d'onglet. */}
          <div key={profil.id} className="om-panel">
            <Ecran />
          </div>
        </div>
      </div>
    </>
  );
}
