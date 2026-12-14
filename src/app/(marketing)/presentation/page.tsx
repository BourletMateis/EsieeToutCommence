import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { EnTeteLanding } from "./_components/EnTeteLanding";
import { EcransRoles } from "./_components/EcransRoles";
import { FaqLanding } from "./_components/FaqLanding";
import { Reveal } from "./_components/Reveal";

export const metadata: Metadata = {
  title: "EsieeToutCommence, la plateforme de gestion scolaire",
  description:
    "Planning, notes, émargement, alternance et communication dans un seul outil. Chaque utilisateur accède uniquement à ce qui le concerne.",
};

/* Systeme visuel repris de la maquette Claude Design:
   - accent unique #1A5FD0, encre #0F2340, texte secondaire #3E4E68,
   - un seul rayon (8px, soit rounded-lg) sur toute la page,
   - alternance blanc / #F7FAFD, sans troisieme fond,
   - police Manrope, declaree dans le layout racine. */
const ENCRE = "text-[#0F2340]";
const SECTION = "mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-[72px]";
const TITRE_SECTION =
  "m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.12] font-extrabold tracking-[-0.025em]";
const PUCE =
  "flex items-baseline gap-[9px] text-[14px] text-[#0F2340]";
const POINT =
  "mt-[-3px] size-[5px] flex-none rounded-lg bg-[#1A5FD0]";

const PUBLICS = [
  {
    num: "01",
    nom: "Écoles d'enseignement supérieur",
    texte:
      "Promotions, semestres et jurys, du relevé de notes au conseil de classe.",
    points: [
      "Moyennes par promotion",
      "Relevés et exports de jury",
      "Projets et soutenances",
    ],
  },
  {
    num: "02",
    nom: "CFA et organismes de formation",
    texte:
      "Le rythme école et entreprise est connu du planning comme de l'assiduité.",
    points: [
      "Calendrier d’alternance",
      "Tuteurs et rendus",
      "États d'assiduité pour le financeur",
    ],
  },
  {
    num: "03",
    nom: "Chambres consulaires",
    texte:
      "Plusieurs sites et plusieurs équipes administratives sur un même compte.",
    points: ["Périmètre par site", "Droits par équipe", "Journal des accès"],
  },
  {
    num: "04",
    nom: "Établissements avec familles",
    texte: "Les parents suivent leur enfant sans jamais voir les autres élèves.",
    points: [
      "Espace parent en lecture",
      "Justification des absences",
      "Documents et attestations",
    ],
  },
];

const ETAPES = [
  {
    quand: "Semaine 1",
    titre: "Reprise de vos fichiers",
    texte:
      "Classes, cours, professeurs et élèves importés depuis vos tableurs et votre logiciel actuel.",
    points: [
      "Import des promotions et des cours",
      "Planning en cours conservé tel quel",
    ],
  },
  {
    quand: "Semaine 2",
    titre: "Comptes et droits",
    texte:
      "La direction crée les comptes et règle les droits de chaque profil, module par module.",
    points: [
      "Un rôle par compte, ajustable",
      "Rattachement des familles et des tuteurs",
    ],
  },
  {
    quand: "Semaine 3",
    titre: "Formation des équipes",
    texte:
      "Deux sessions, une pour la direction et le secrétariat, une pour les professeurs.",
    points: [
      "Support joignable pendant les cours",
      "Aucune installation sur les postes",
    ],
  },
];

const COLONNES_PIED = [
  {
    titre: "Produit",
    liens: [
      { label: "Utilisateurs", href: "#acteurs" },
      { label: "Rôles et droits", href: "/presentation/profils" },
      { label: "Émargement", href: "#acteurs" },
      { label: "Alternance", href: "#etablissements" },
    ],
  },
  {
    titre: "Établissement",
    liens: [
      { label: "Demander une démo", href: "#demo" },
      { label: "Mise en route", href: "#mise-en-route" },
      { label: "FAQ", href: "#faq" },
      { label: "Support", href: "#faq" },
    ],
  },
  {
    titre: "Informations",
    liens: [
      { label: "Mentions légales", href: "#haut" },
      { label: "Données personnelles", href: "#haut" },
      { label: "Accessibilité", href: "#haut" },
      { label: "Contact", href: "#demo" },
    ],
  },
];

export default function PagePresentation() {
  return (
    <div
      className={`max-w-full overflow-x-hidden bg-white font-[family-name:var(--font-manrope)] ${ENCRE} antialiased`}
    >
      <EnTeteLanding />

      {/* Hero: photo du hall en fond, voile degrade pour garder le texte
          lisible a gauche. Sous 1100px le voile devient uniforme. */}
      <section
        id="haut"
        className="relative overflow-hidden border-b border-[#E1E8F2] bg-[#F7FAFD]"
      >
        <div className="absolute inset-0">
          <Image
            src="/landing/hall.jpg"
            alt="Élèves dans le hall d'un établissement"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_30%]"
          />
          <div id="hero-scrim" className="absolute inset-0" />
        </div>

        <div className="relative mx-auto flex max-w-[1400px] flex-wrap items-center gap-8 px-5 pt-14 pb-16 sm:gap-12 sm:px-8 sm:pt-[76px] sm:pb-[84px]">
          <div id="hero-copy" className="min-w-0 flex-1 basis-[440px]">
            <h1 className="m-0 mb-[22px] max-w-[15em] text-[clamp(38px,4.6vw,62px)] leading-[1.06] font-extrabold tracking-[-0.03em]">
              Toute la vie de votre établissement, dans un seul outil
            </h1>
            <p className="m-0 mb-[34px] max-w-[30em] text-[19px] leading-[1.55] text-pretty text-[#3E4E68]">
              Planning, notes, émargement, alternance, communication. Chaque
              utilisateur accède uniquement à ce qui le concerne.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link
                href="#demo"
                className="flex min-h-13 items-center gap-2.5 rounded-lg bg-[#1A5FD0] px-[26px] text-[16px] font-semibold text-white transition-colors hover:bg-[#14479E]"
              >
                Demander une démo <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/auth/login"
                className="flex min-h-13 items-center rounded-lg border border-[#C9D6E8] bg-white px-[26px] text-[16px] font-semibold text-[#1A5FD0] transition-colors hover:border-[#1A5FD0]"
              >
                Se connecter
              </Link>
            </div>
          </div>

          {/* Capture reelle du tableau de bord eleve (compte de demonstration),
              prise sur l'application: c'est l'ecran que decrit le titre. */}
          <div id="hero-visual" className="min-w-0 flex-1 basis-[520px]">
            <figure className="m-0 overflow-hidden rounded-lg border border-[#E1E8F2] bg-white shadow-[0_18px_40px_rgba(15,35,64,0.10)]">
              <Image
                src="/landing/tableau-de-bord-eleve.png"
                alt="Tableau de bord d'un élève : moyenne générale, dernières actualités, documents récents et contacts du campus"
                width={2880}
                height={1560}
                priority
                sizes="(max-width: 900px) 100vw, 52vw"
                className="block h-auto w-full"
              />
              <figcaption className="border-t border-[#EDF2F8] px-5 py-4 text-[14px] text-[#5A6B85]">
                Le tableau de bord n&apos;affiche que les modules autorisés pour
                le profil connecté.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Les six roles, un ecran du produit par onglet. */}
      <Reveal
        as="div"
        id="acteurs"
        className="border-b border-[#E1E8F2] bg-[#F7FAFD]"
      >
        <div className={SECTION}>
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-6">
            <h2 className={`${TITRE_SECTION} flex-1 basis-[420px]`}>
              Une plateforme pensée pour tous les acteurs
            </h2>
            <p className="m-0 text-[15px] text-[#3E4E68]">
              Un seul outil, des accès{" "}
              <strong className="font-bold text-[#0F2340]">
                adaptés à chaque rôle
              </strong>
              .
            </p>
          </div>
          <EcransRoles />
        </div>
      </Reveal>

      <Reveal as="div" id="etablissements" className="border-b border-[#E1E8F2]">
        <div className={SECTION}>
          <div className="mb-[34px] flex flex-wrap items-baseline justify-between gap-7">
            <h2 className={`${TITRE_SECTION} max-w-[22em] flex-1 basis-[420px]`}>
              Pour quels établissements
            </h2>
            <p className="m-0 max-w-[32em] flex-1 basis-[300px] text-[15px] text-[#3E4E68]">
              Les rôles et les modules s&apos;activent selon votre organisation,
              sans développement spécifique.
            </p>
          </div>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
            {PUBLICS.map((sujet) => (
              <div
                key={sujet.num}
                className="relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-[#E1E8F2] bg-white px-6 pt-[22px] pb-6 transition-[border-color,box-shadow,transform] duration-250 hover:-translate-y-0.5 hover:border-[#C9D6E8] hover:shadow-[0_10px_24px_rgba(15,35,64,0.06)]"
              >
                <span className="absolute top-4 right-5 text-[13px] font-bold tabular-nums text-[#C9D6E8]">
                  {sujet.num}
                </span>
                <span className="pr-9 text-[18px] font-bold tracking-[-0.01em]">
                  {sujet.nom}
                </span>
                <span className="text-[14px] leading-[1.5] text-[#3E4E68]">
                  {sujet.texte}
                </span>
                <span className="flex flex-col gap-[7px] border-t border-[#EDF2F8] pt-1.5">
                  {sujet.points.map((point) => (
                    <span key={point} className={PUCE}>
                      <span aria-hidden="true" className={POINT} />
                      {point}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal
        as="div"
        id="mise-en-route"
        className="border-b border-[#E1E8F2] bg-[#F7FAFD]"
      >
        <div className={SECTION}>
          <div className="mb-[34px] flex flex-wrap items-baseline justify-between gap-7">
            <h2 className={`${TITRE_SECTION} max-w-[22em] flex-1 basis-[420px]`}>
              Mise en route en trois semaines
            </h2>
            <p className="m-0 max-w-[32em] flex-1 basis-[300px] text-[15px] text-[#3E4E68]">
              Reprise de vos fichiers existants, puis accompagnement de vos
              équipes jusqu&apos;à la première rentrée.
            </p>
          </div>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))]">
            {ETAPES.map((etape) => (
              <div
                key={etape.quand}
                className="min-w-0 rounded-lg border border-[#E1E8F2] bg-white px-6 pt-[22px] pb-6"
              >
                <div className="mb-2.5 text-[13px] font-bold text-[#1A5FD0]">
                  {etape.quand}
                </div>
                <div className="mb-2 text-[18px] font-bold tracking-[-0.01em]">
                  {etape.titre}
                </div>
                <div className="mb-3.5 text-[14px] leading-[1.55] text-[#3E4E68]">
                  {etape.texte}
                </div>
                <div className="flex flex-col gap-[7px] border-t border-[#EDF2F8] pt-3">
                  {etape.points.map((point) => (
                    <span key={point} className={PUCE}>
                      <span aria-hidden="true" className={POINT} />
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Bande sombre: preuve de tracabilite a gauche, appel a l'action a
          droite. Seule rupture de fond de la page. */}
      <Reveal as="div" id="demo" className="bg-[#0F2340] text-white">
        <div className="flex flex-wrap">
          <div className="relative min-h-65 min-w-0 flex-1 basis-[280px] bg-[#132C4E]">
            <Image
              src="/landing/emargement.jpg"
              alt="Un élève pointe sa présence avec son téléphone devant un écran de salle"
              fill
              sizes="(max-width: 900px) 100vw, 30vw"
              className="object-cover object-[50%_55%]"
            />
          </div>
          <div className="flex min-w-0 flex-[2] basis-[420px] items-center px-6 py-14 sm:px-10 sm:py-16">
            <div>
              <h2 className="m-0 mb-4 max-w-[20em] text-[clamp(26px,2.8vw,36px)] leading-[1.14] font-extrabold tracking-[-0.025em] text-white">
                Chaque écriture est datée, attribuée et exportable
              </h2>
              <p className="m-0 max-w-[34em] text-[16px] leading-[1.6] text-[#C3D2E8]">
                Notes, assiduité, conventions et accès aux comptes. Hébergement
                en France, exports disponibles à tout moment pour un audit ou un
                financeur.
              </p>
            </div>
          </div>
          <div className="flex min-w-0 flex-1 basis-[340px] flex-wrap items-center justify-between gap-x-8 gap-y-6 bg-[#0B1B31] px-6 py-12 sm:px-10 sm:py-14">
            <div className="min-w-0 flex-1 basis-[280px]">
              <div className="max-w-[18em] text-[clamp(22px,2.2vw,27px)] leading-[1.2] font-extrabold tracking-[-0.02em]">
                Prêt à simplifier la gestion de votre établissement ?
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="mailto:contact@esieetoutcommence.fr?subject=Demande%20de%20d%C3%A9mo"
                className="flex min-h-12 items-center gap-2.5 rounded-lg bg-[#1A5FD0] px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-[#3C7BE6]"
              >
                Demander une démo <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="#faq"
                className="flex min-h-12 items-center rounded-lg border border-[#35507B] px-[22px] text-[15px] font-semibold text-white transition-colors hover:border-[#7C9AC8] hover:bg-[#132C4E]"
              >
                Consulter la FAQ
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="div" id="faq">
        <div className="mx-auto max-w-[960px] px-5 py-16 sm:px-8 sm:py-[76px]">
          <h2 className={`${TITRE_SECTION} mb-8`}>Questions fréquentes</h2>
          <FaqLanding />
        </div>
      </Reveal>

      <footer className="border-t border-[#E1E8F2] bg-[#F7FAFD]">
        <div className="mx-auto grid max-w-[1400px] gap-9 px-5 pt-14 pb-7 sm:px-8 [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))]">
          <div>
            <div className="mb-3 text-[18px] font-extrabold tracking-[-0.02em]">
              Esiee<span className="text-[#1A5FD0]">ToutCommence</span>
            </div>
            <p className="m-0 mb-3.5 max-w-[26em] text-[14px] leading-[1.6] text-[#3E4E68]">
              Plateforme de gestion scolaire pour l&apos;enseignement supérieur
              et les centres de formation.
            </p>
            <p className="m-0 text-[14px] leading-[1.6] text-[#3E4E68]">
              contact@esieetoutcommence.fr
              <br />
              01 84 00 00 00
            </p>
          </div>
          {COLONNES_PIED.map((colonne) => (
            <div key={colonne.titre}>
              <div className="mb-2 text-[13px] text-[#5A6B85]">
                {colonne.titre}
              </div>
              <div className="flex flex-col">
                {colonne.liens.map((lien) => (
                  <Link
                    key={lien.label}
                    href={lien.href}
                    className="flex min-h-11 items-center text-[15px] text-[#0F2340] transition-colors hover:text-[#1A5FD0]"
                  >
                    {lien.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-6 border-t border-[#E1E8F2] px-5 pt-4.5 pb-10 sm:px-8">
          <span className="text-[13px] text-[#5A6B85]">
            2026 EsieeToutCommence
          </span>
          <span className="text-[13px] text-[#5A6B85]">
            Hébergement en France, données scolaires conservées en Union
            européenne
          </span>
        </div>
      </footer>
    </div>
  );
}
