import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Check,
  ClipboardList,
  FolderKanban,
  FolderOpen,
  GraduationCap,
  KeyRound,
  LifeBuoy,
  MessageSquare,
  Newspaper,
  QrCode,
  ScanLine,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { LandingNav } from "./_components/LandingNav";
import { Reveal } from "./_components/Reveal";

export const metadata: Metadata = {
  title: "EsieeToutCommence, la plateforme de gestion scolaire",
  description:
    "Scolarité, pédagogie, alternance et émargement dans un seul outil. Chaque profil accède à ce qui le concerne, et rien d'autre.",
};

/* Materiau des cartes: identique a la page de connexion. */
const OMBRE_CARTE =
  "0 1px 0 rgba(15,23,42,0.06), 0 10px 30px rgba(15,23,42,0.06)";

const GRILLE_POINTS = {
  backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
  backgroundSize: "24px 24px",
};

/* Chiffres verifiables dans le depot (src/modules, src/app, ROLE_LABELS). */
const PORTEE = [
  { valeur: "12", libelle: "modules métier" },
  { valeur: "54", libelle: "écrans" },
  { valeur: "7", libelle: "profils" },
];

/* Un module par dossier de src/modules. */
const MODULES: { titre: string; icone: LucideIcon }[] = [
  { titre: "Pédagogie", icone: GraduationCap },
  { titre: "Émargement", icone: QrCode },
  { titre: "Projets", icone: FolderKanban },
  { titre: "Planning", icone: CalendarDays },
  { titre: "Carrière et alternance", icone: Briefcase },
  { titre: "Support", icone: LifeBuoy },
  { titre: "Documents", icone: FolderOpen },
  { titre: "Actualités", icone: Newspaper },
  { titre: "Communication", icone: MessageSquare },
  { titre: "Espace parent", icone: UserRound },
  { titre: "Administration", icone: ShieldCheck },
  { titre: "Accès et sessions", icone: KeyRound },
];

/* Libelles issus de ROLE_LABELS. Couleurs identiques aux acces rapides
   de la page de connexion. */
const PROFILS = [
  {
    role: "Élève",
    pastille: "bg-[#89aae6]/15 text-[#3685b5] border-[#89aae6]/30",
    resume: "Sa scolarité, ses notes, son émargement.",
  },
  {
    role: "Professeur",
    pastille: "bg-[#ac80a0]/15 text-[#ac80a0] border-[#ac80a0]/30",
    resume: "Ses classes, l'appel, la saisie des notes.",
  },
  {
    role: "Responsable pédagogique",
    pastille: "bg-purple-50 text-purple-700 border-purple-200",
    resume: "Toute la pédagogie d'une promotion.",
  },
  {
    role: "Secrétariat",
    pastille: "bg-amber-50 text-amber-700 border-amber-200",
    resume: "Les tickets, les documents, la vie de l'école.",
  },
  {
    role: "Direction",
    pastille: "bg-[#0471a6]/10 text-[#0471a6] border-[#0471a6]/30",
    resume: "Les comptes, les droits, le planning.",
  },
  {
    role: "Tuteur professionnel",
    pastille: "bg-emerald-50 text-emerald-700 border-emerald-200",
    resume: "Le livret de son apprenti. Rien d'autre.",
  },
  {
    role: "Parent d'élève",
    pastille: "bg-slate-100 text-slate-700 border-slate-200",
    resume: "La scolarité de son enfant, la messagerie.",
  },
];

const ETAPES_EMARGEMENT = [
  {
    titre: "L'intervenant ouvre la session",
    corps: "Un QR code s'affiche à l'écran.",
    icone: QrCode,
  },
  {
    titre: "Les élèves scannent",
    corps: "Avec leur téléphone, sans application.",
    icone: ScanLine,
  },
  {
    titre: "Le rapport est prêt",
    corps: "Absences nominatives, archivées par session.",
    icone: ClipboardList,
  },
];

/* Apercu illustratif d'une session d'appel dans le panneau sombre. */
const APERCU_APPEL = [
  { nom: "Camille R.", present: true },
  { nom: "Yanis B.", present: true },
  { nom: "Léa M.", present: true },
  { nom: "Adam K.", present: false },
];

const CARTE_BLANCHE =
  "rounded-[28px] border border-[#E2E8F0] bg-white";

export default function PresentationPage() {
  return (
    <div className="min-h-[100dvh] bg-[#F1F5F9] font-sans text-[#1E293B]">
      <LandingNav />

      <main id="contenu" className="mx-auto max-w-[1448px] px-4 pt-6 md:px-6">
        {/* Hero: deux cartes cote a cote, comme la page de connexion. */}
        <section className="grid gap-4 md:gap-6 lg:grid-cols-2">
          <div
            className={`flex flex-col justify-center p-7 md:p-10 lg:p-12 ${CARTE_BLANCHE}`}
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <p className="inline-flex h-8 w-fit items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[12px] font-semibold text-[#6b7a90]">
              Plateforme de gestion scolaire
            </p>
            <h1 className="font-heading mt-6 text-[36px] leading-[1.05] font-bold tracking-tight text-balance text-[#1E293B] md:text-[48px] lg:text-[56px]">
              Toute la vie de l&apos;école, dans un seul outil.
            </h1>
            <p className="mt-5 max-w-[50ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[17px]">
              Scolarité, pédagogie, alternance et présences. Chaque profil
              ouvre la plateforme et trouve ce qui le concerne, sans rien voir
              du reste.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/auth/login"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#00A3E0] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#0092c9] focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none active:translate-y-px"
              >
                Ouvrir la plateforme
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="#modules"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-6 text-[14px] font-bold text-[#1E293B] transition-colors hover:bg-[#F8FAFC] focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none active:translate-y-px"
              >
                Voir les modules
              </Link>
            </div>
          </div>

          {/* Panneau sombre: une seule carte, la session d'appel. */}
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[28px] bg-[#0F172A] p-6 md:p-10 lg:min-h-0">
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={GRILLE_POINTS}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 size-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,163,224,0.18) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <div
              className="relative w-full max-w-[400px] rounded-xl border p-5"
              style={{
                background: "rgba(17,24,39,0.82)",
                backdropFilter: "blur(12px)",
                borderColor: "rgba(255,255,255,0.09)",
                boxShadow: "0 8px 32px rgba(0,163,224,0.08)",
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-medium tracking-wide text-slate-400 uppercase">
                    Session d&apos;appel
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-white">
                    Algorithmique, promo 2
                  </p>
                </div>
                <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 text-[11px] font-semibold text-emerald-300">
                  <span
                    className="size-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  En cours
                </span>
              </div>

              <div className="mt-5 grid grid-cols-[auto_1fr] gap-5">
                <div
                  className="grid size-[96px] grid-cols-6 gap-[3px] rounded-lg bg-white p-2"
                  aria-hidden="true"
                >
                  {QR_MOTIF.map((plein, index) => (
                    <span
                      key={index}
                      className={`rounded-[1px] ${plein ? "bg-[#0F172A]" : "bg-transparent"}`}
                    />
                  ))}
                </div>
                <ul className="flex flex-col justify-center gap-2">
                  {APERCU_APPEL.map((eleve) => (
                    <li
                      key={eleve.nom}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="text-slate-200">{eleve.nom}</span>
                      {eleve.present ? (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <Check className="size-3.5" aria-hidden="true" />
                          Présent
                        </span>
                      ) : (
                        <span className="text-slate-500">En attente</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Bento: une seule grille de 12 colonnes, cinq cartes. */}
        <section className="mt-4 grid gap-4 md:mt-6 md:gap-6 lg:grid-cols-12">
          {/* Emargement: grande carte, image + trois etapes. */}
          <Reveal
            id="emargement"
            className={`flex scroll-mt-28 flex-col overflow-hidden lg:col-span-7 lg:row-span-2 ${CARTE_BLANCHE}`}
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <div className="relative min-h-[240px] flex-1 lg:min-h-[300px]">
              <Image
                src="/landing/emargement.jpg"
                alt="Un étudiant présente son téléphone devant un écran d'émargement mural"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="p-7 md:p-8">
              <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
                Émargement
              </p>
              <h2 className="font-heading mt-3 text-[28px] leading-tight font-bold tracking-tight text-balance text-[#1E293B] md:text-[34px]">
                L&apos;appel prend le temps d&apos;un scan.
              </h2>
              <ol className="mt-6 grid gap-5 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3">
                {ETAPES_EMARGEMENT.map((etape) => {
                  const Icone = etape.icone;
                  return (
                    <li key={etape.titre}>
                      <span className="flex size-10 items-center justify-center rounded-xl bg-[#89aae6]/20 text-[#3685b5]">
                        <Icone className="size-5" aria-hidden="true" />
                      </span>
                      <p className="mt-3 text-[15px] font-semibold text-[#1E293B]">
                        {etape.titre}
                      </p>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#6b7a90]">
                        {etape.corps}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>

          {/* Chiffres: trois nombres tires du depot. */}
          <Reveal
            className={`p-7 md:p-8 lg:col-span-5 ${CARTE_BLANCHE}`}
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
              Portée
            </p>
            <dl className="mt-5 grid grid-cols-3 divide-x divide-[#E2E8F0]">
              {PORTEE.map((item, index) => (
                <div
                  key={item.libelle}
                  className={index === 0 ? "pr-4" : "px-4"}
                >
                  <dd className="font-heading text-[40px] leading-none font-bold tracking-tight text-[#1E293B] tabular-nums md:text-[48px]">
                    {item.valeur}
                  </dd>
                  <dt className="mt-2 text-[13px] font-semibold text-[#6b7a90]">
                    {item.libelle}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Profils: carte sombre, un role par ligne. */}
          <Reveal
            id="profils"
            className="relative scroll-mt-28 overflow-hidden rounded-[28px] bg-[#0F172A] p-7 md:p-8 lg:col-span-5"
          >
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={GRILLE_POINTS}
              aria-hidden="true"
            />
            <div className="relative">
              <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
                Profils
              </p>
              <h2 className="font-heading mt-3 text-[28px] leading-tight font-bold tracking-tight text-balance text-white md:text-[34px]">
                Chacun voit ce qui le regarde.
              </h2>
              <ul className="mt-6 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                {PROFILS.map((profil) => (
                  <li
                    key={profil.role}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span
                      className={`inline-flex h-7 w-fit shrink-0 items-center rounded-lg border px-2.5 text-[12px] font-semibold ${profil.pastille}`}
                    >
                      {profil.role}
                    </span>
                    <span className="text-[13px] text-slate-400 sm:text-right">
                      {profil.resume}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Modules: douze noms, une icone chacun. */}
          <Reveal
            id="modules"
            className={`scroll-mt-28 p-7 md:p-8 lg:col-span-8 ${CARTE_BLANCHE}`}
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
              Modules
            </p>
            <h2 className="font-heading mt-3 text-[28px] leading-tight font-bold tracking-tight text-balance text-[#1E293B] md:text-[34px]">
              Douze modules, activés selon les droits.
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3 lg:grid-cols-4">
              {MODULES.map((module) => {
                const Icone = module.icone;
                return (
                  <li key={module.titre} className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#89aae6]/20 text-[#3685b5]">
                      <Icone className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-[14px] font-semibold text-[#1E293B]">
                      {module.titre}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Appel a l'action. */}
          <Reveal
            className={`flex flex-col justify-between p-7 md:p-8 lg:col-span-4 ${CARTE_BLANCHE}`}
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <div>
              <h2 className="font-heading text-[28px] leading-tight font-bold tracking-tight text-balance text-[#1E293B] md:text-[34px]">
                Prenez la main sur la plateforme.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed font-medium text-[#6b7a90]">
                Connectez-vous avec votre compte établissement. Le tableau de
                bord se charge avec les modules de votre profil.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/auth/login"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#00A3E0] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#0092c9] focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none active:translate-y-px"
              >
                Se connecter
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/faq"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-6 text-[14px] font-bold text-[#1E293B] transition-colors hover:bg-[#F8FAFC] focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none active:translate-y-px"
              >
                Consulter la FAQ
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1448px] flex-col gap-2 px-6 py-8 text-[13px] font-medium text-[#6b7a90] md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-heading flex min-h-11 items-center font-bold text-[#1E293B]">
          EsieeToutCommence
        </p>
        <nav className="flex flex-wrap items-center gap-x-6">
          <Link
            href="/faq"
            className="inline-flex min-h-11 items-center transition-colors hover:text-[#1E293B]"
          >
            FAQ
          </Link>
          <Link
            href="/auth/login"
            className="inline-flex min-h-11 items-center transition-colors hover:text-[#1E293B]"
          >
            Connexion
          </Link>
        </nav>
      </footer>
    </div>
  );
}

/* Motif fixe 6x6 evoquant un QR code, purement decoratif. */
const QR_MOTIF = [
  1, 1, 1, 0, 1, 0,
  1, 0, 1, 0, 0, 1,
  1, 1, 1, 1, 0, 1,
  0, 0, 1, 0, 1, 0,
  1, 0, 0, 1, 1, 1,
  1, 1, 0, 1, 0, 1,
].map((v) => v === 1);
