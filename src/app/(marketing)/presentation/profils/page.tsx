import type { Metadata } from "next";
import Link from "next/link";

import { ECRANS } from "../_components/EcransProduit";
import { PROFILS } from "../_components/profils";

export const metadata: Metadata = {
  title: "Ce que chaque profil peut faire, EsieeToutCommence",
  description:
    "La liste complète des fonctionnalités, profil par profil, avec l'écran correspondant. Les droits sont vérifiés côté serveur et ajustables compte par compte.",
};

export default function PageProfils() {
  return (
    <div className="max-w-full overflow-x-hidden bg-white font-[family-name:var(--font-manrope)] text-[#0F2340] antialiased">
      {/* En-tete simplifie: sur une page de detail, les liens ramenent a
          l'accueil plutot que de dupliquer la navigation complete. */}
      <header className="sticky top-0 z-30 border-b border-[#E1E8F2] bg-white/95 backdrop-blur-[8px]">
        <div className="mx-auto flex max-w-[1400px] flex-nowrap items-center gap-3 px-4 py-3 sm:gap-[18px] sm:px-8 sm:py-3.5">
          <Link
            href="/presentation"
            className="flex min-h-11 flex-none items-center overflow-hidden text-[16px] font-extrabold tracking-[-0.02em] whitespace-nowrap sm:text-[20px]"
          >
            Esiee<span className="text-[#1A5FD0]">ToutCommence</span>
          </Link>
          <nav className="hidden min-w-0 flex-auto flex-nowrap justify-center gap-5 min-[860px]:flex">
            {[
              { href: "/presentation#acteurs", label: "Utilisateurs" },
              { href: "/presentation#etablissements", label: "Établissements" },
              { href: "/presentation#faq", label: "FAQ" },
            ].map((lien) => (
              <Link
                key={lien.label}
                href={lien.href}
                className="flex min-h-11 items-center text-[15px] font-medium whitespace-nowrap text-[#3E4E68] transition-colors hover:text-[#1A5FD0]"
              >
                {lien.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/presentation#demo"
            className="ml-auto flex min-h-11 flex-none items-center rounded-lg bg-[#1A5FD0] px-4 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#14479E] sm:px-5 sm:text-[15px]"
          >
            Demander une démo
          </Link>
        </div>
      </header>

      <section className="border-b border-[#E1E8F2] bg-[#EEF3FA]">
        <div className="mx-auto max-w-[1400px] px-5 pt-12 pb-14 sm:px-8 sm:pt-14 sm:pb-15">
          <Link
            href="/presentation#acteurs"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-[#1A5FD0] hover:text-[#14479E]"
          >
            <span aria-hidden="true">←</span> Retour à l&apos;accueil
          </Link>
          <h1 className="mt-2 mb-[18px] max-w-[20em] text-[clamp(32px,3.8vw,52px)] leading-[1.08] font-extrabold tracking-[-0.03em]">
            Ce que chaque profil peut faire
          </h1>
          <p className="m-0 mb-7 max-w-[38em] text-[18px] leading-[1.55] text-[#3E4E68]">
            La liste complète des fonctionnalités, profil par profil, avec
            l&apos;écran correspondant. Les droits sont vérifiés côté serveur
            avant chaque écran et ajustables compte par compte.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {PROFILS.map((profil) => (
              <a
                key={profil.id}
                href={`#${profil.id}`}
                className="flex min-h-11 items-center rounded-lg border border-[#C9D6E8] bg-white px-4 text-[15px] font-semibold text-[#0F2340] transition-colors hover:border-[#1A5FD0] hover:text-[#1A5FD0]"
              >
                {profil.nom}
              </a>
            ))}
          </div>
        </div>
      </section>

      {PROFILS.map((profil, index) => {
        const Ecran = ECRANS[profil.id];
        return (
          <section
            key={profil.id}
            id={profil.id}
            className={`scroll-mt-[140px] border-b border-[#E1E8F2] ${
              index % 2 ? "bg-[#F7FAFD]" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-[1400px] px-5 pt-14 pb-15 sm:px-8 sm:pt-16 sm:pb-17">
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-6 border-b border-[#E1E8F2] pb-5">
                <div className="min-w-0 flex-1 basis-[420px]">
                  <h2 className="m-0 mb-2.5 text-[clamp(26px,2.8vw,36px)] leading-[1.14] font-extrabold tracking-[-0.025em]">
                    {profil.nom}
                  </h2>
                  <p className="m-0 max-w-[36em] text-[17px] leading-[1.55] text-[#3E4E68]">
                    {profil.resumeLong}
                  </p>
                </div>
                <span className="text-[14px] text-[#5A6B85]">
                  {profil.modules}
                </span>
              </div>

              <div className="flex flex-wrap items-start gap-9">
                <div className="min-w-0 flex-1 basis-[360px]">
                  {profil.fonctions.map((fonction) => (
                    <div
                      key={fonction.titre}
                      className="border-b border-[#EDF2F8] py-4"
                    >
                      <div className="mb-1 text-[16px] font-semibold">
                        {fonction.titre}
                      </div>
                      <div className="text-[14px] leading-[1.55] text-[#3E4E68]">
                        {fonction.texte}
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-2.5 pt-5">
                    <span className="flex-[1_1_100%] text-[14px] text-[#5A6B85]">
                      Ce profil n&apos;accède pas à
                    </span>
                    {profil.exclus.map((exclu) => (
                      <span
                        key={exclu}
                        className="rounded-lg border border-[#E1E8F2] bg-white px-3 py-2 text-[14px] text-[#3E4E68]"
                      >
                        {exclu}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1 basis-[460px]">
                  <Ecran />
                  <div className="mt-2.5 text-[13px] text-[#5A6B85]">
                    {profil.legende}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-[#0F2340] text-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-10 gap-y-7 px-5 py-14 sm:px-8 sm:py-15">
          <div className="min-w-0 flex-1 basis-[420px]">
            <h2 className="m-0 mb-3 text-[clamp(24px,2.6vw,34px)] leading-[1.15] font-extrabold tracking-[-0.025em] text-white">
              Voir ces écrans sur l&apos;organisation de votre établissement
            </h2>
            <p className="m-0 max-w-[34em] text-[16px] leading-[1.6] text-[#C3D2E8]">
              Une démonstration de 40 minutes avec votre direction et votre
              équipe pédagogique.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/presentation#demo"
              className="flex min-h-12 items-center gap-2.5 rounded-lg bg-[#1A5FD0] px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-[#3C7BE6]"
            >
              Demander une démo <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/presentation#faq"
              className="flex min-h-12 items-center rounded-lg border border-[#35507B] px-[22px] text-[15px] font-semibold text-white transition-colors hover:border-[#7C9AC8] hover:bg-[#132C4E]"
            >
              Consulter la FAQ
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E1E8F2] bg-[#F7FAFD]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 px-5 py-6 sm:px-8">
          <Link
            href="/presentation"
            className="flex min-h-11 items-center text-[15px] font-semibold text-[#1A5FD0] hover:text-[#14479E]"
          >
            Retour à l&apos;accueil
          </Link>
          <span className="text-[13px] text-[#5A6B85]">
            2026 EsieeToutCommence
          </span>
        </div>
      </footer>
    </div>
  );
}
