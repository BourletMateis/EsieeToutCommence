"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    q: "Un utilisateur peut il voir des données qui ne le concernent pas ?",
    a: "Non. Les droits sont vérifiés côté serveur avant l'affichage de chaque écran, puis appliqués jusqu'aux requêtes en base. Masquer un élément dans l'interface ne suffit pas, la donnée n'est pas envoyée.",
  },
  {
    q: "Peut on ajuster les droits compte par compte ?",
    a: "Oui. Chaque compte part d'un rôle, puis la direction ouvre ou ferme un module et sa portée pour ce compte précis. La modification prend effet à la requête suivante et reste tracée.",
  },
  {
    q: "Que devient notre planning existant ?",
    a: "Il est repris tel quel pour l'année en cours. Le moteur de génération sert ensuite à préparer l'année suivante à partir des disponibilités déclarées par les professeurs.",
  },
  {
    q: "L'émargement fonctionne il sans application à installer ?",
    a: "Oui. L'élève scanne le QR code affiché en salle avec son téléphone. La session expire seule et l'empreinte de l'appareil empêche un second pointage pour un autre élève.",
  },
  {
    q: "Comment justifier notre suivi d'assiduité lors d'un audit ?",
    a: "Chaque session d'appel conserve la date, la salle, le professeur et l'heure de chaque pointage. Les états d'assiduité et de notes s'exportent par promotion ou par apprenti.",
  },
  {
    q: "Combien de temps prend la reprise de nos données ?",
    a: "Trois semaines en moyenne, du transfert de vos fichiers à la formation des équipes. Vos classes, vos cours et vos comptes sont importés depuis vos tableurs actuels.",
  },
];

/** Accordeon a ouverture unique: la premiere reponse est ouverte au chargement. */
export function FaqLanding() {
  const [ouverte, setOuverte] = useState(0);

  return (
    <>
      {QUESTIONS.map((item, index) => {
        const estOuverte = ouverte === index;
        return (
          <div
            key={item.q}
            className="mb-3 rounded-lg border border-[#E1E8F2] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#C9D6E8] hover:shadow-[0_6px_18px_rgba(15,35,64,0.05)]"
          >
            <button
              type="button"
              aria-expanded={estOuverte}
              onClick={() => setOuverte(estOuverte ? -1 : index)}
              className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-5 px-[22px] py-4 text-left text-[17px] font-semibold text-[#0F2340] transition-colors hover:text-[#1A5FD0]"
            >
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className={`flex-none text-[22px] leading-none font-normal text-[#5A6B85] transition-transform duration-250 ${
                  estOuverte ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {estOuverte ? (
              <div className="om-answer pt-0 pr-15 pb-5 pl-[22px] text-[16px] leading-[1.6] text-[#3E4E68]">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </>
  );
}
