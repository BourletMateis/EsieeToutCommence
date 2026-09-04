"use client";

import { QRCodeSVG } from "qrcode.react";

/* Apercu du module d'emargement, compose a partir des ecrans reels
   (QrCodeDisplay et AttendanceReport dans src/modules/attendance). Le QR est
   genere pour de vrai, les noms et les heures sont un exemple. */
const POINTAGES = [
  { nom: "Camille Rousseau", heure: "09:02", retard: false },
  { nom: "Yanis Benali", heure: "09:03", retard: false },
  { nom: "Léa Fontaine", heure: "09:11", retard: true },
];

const SCAN_URL =
  "https://esieetoutcommence.fr/dashboard/emargement/scan?code=A7K2-PR3S";

export function ApercuEmargement() {
  return (
    <div
      className="relative flex flex-col items-center justify-center gap-4 overflow-hidden p-6 md:min-h-[540px] md:p-10 md:pb-28 lg:min-h-0"
      aria-label="Aperçu du module d'émargement: session d'appel avec QR code et rapport de présence"
    >
      {/* Ecran de la salle: la session en cours, telle que l'intervenant la voit. */}
      <div className="w-full max-w-[320px] rounded-3xl border border-slate-200/70 bg-white p-5">
        <p className="text-[17px] font-semibold tracking-tight text-[#0f1a2e]">
          Session d&apos;appel en cours
        </p>
        <p className="mt-0.5 text-[12px] text-[#6b7a90]">
          Expire à <span className="text-slate-800">09:15</span>
        </p>
        <div className="mt-4 rounded-2xl border-2 border-slate-200 p-3">
          <QRCodeSVG
            value={SCAN_URL}
            level="M"
            className="h-auto w-full"
            aria-hidden="true"
          />
        </div>
        <p className="mt-3 text-center text-[12px] text-[#6b7a90]">
          Un appareil, un pointage par session.
        </p>
      </div>

      {/* Rapport de session: sous la carte sur mobile, en superposition
          comme un second ecran a partir des tablettes. */}
      <div className="w-full max-w-[320px] rounded-2xl border border-white/10 bg-[#111C31] p-4 md:absolute md:right-8 md:bottom-8 md:w-[248px]">
        <div className="flex items-baseline justify-between">
          <p className="text-[12px] font-semibold text-white">
            Rapport de session
          </p>
          <p className="text-[11px] text-slate-400">M1 Réseaux</p>
        </div>
        <dl className="mt-3 grid grid-cols-3 gap-2">
          {[
            ["Présents", "24"],
            ["Retards", "2"],
            ["Absents", "1"],
          ].map(([libelle, valeur]) => (
            <div key={libelle}>
              <dd className="font-heading text-[20px] leading-none font-bold text-white tabular-nums">
                {valeur}
              </dd>
              <dt className="mt-1 text-[11px] text-slate-400">{libelle}</dt>
            </div>
          ))}
        </dl>
        <ul className="mt-3 border-t border-white/10 text-[11px]">
          {POINTAGES.map((pointage) => (
            <li
              key={pointage.nom}
              className="flex items-center justify-between gap-2 border-b border-white/10 py-1.5 last:border-b-0"
            >
              <span className="truncate text-slate-200">{pointage.nom}</span>
              <span
                className={`shrink-0 tabular-nums ${pointage.retard ? "text-amber-300" : "text-emerald-300"}`}
              >
                {pointage.retard ? "Retard" : "Présent"} {pointage.heure}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
