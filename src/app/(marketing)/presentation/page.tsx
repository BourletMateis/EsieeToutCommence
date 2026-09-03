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

const VERRE = {
  background: "rgba(15,23,42,0.75)",
  backdropFilter: "blur(8px)",
  borderColor: "rgba(255,255,255,0.08)",
};

/* Chiffres verifiables dans le depot (src/modules, src/app, ROLE_LABELS,
   supabase/migrations). Pas de metrique marketing. */
const PORTEE = [
  { valeur: "12", libelle: "modules métier", detail: "de l'émargement au support" },
  { valeur: "54", libelle: "écrans", detail: "tableau de bord, mobile compris" },
  { valeur: "7", libelle: "profils", detail: "de l'élève au tuteur en entreprise" },
  { valeur: "39", libelle: "migrations", detail: "droits appliqués en base" },
];

/* Un module par dossier de src/modules. Les ecrans listes existent dans
   la navigation du tableau de bord. */
const MODULES: {
  titre: string;
  corps: string;
  ecrans: string[];
  icone: LucideIcon;
}[] = [
  {
    titre: "Pédagogie",
    corps: "Classes, supports de cours, notes et moyennes par promotion.",
    ecrans: ["Classes", "Cours", "Notes & moyennes"],
    icone: GraduationCap,
  },
  {
    titre: "Émargement",
    corps: "Sessions d'appel par QR code, rapport d'absences à la fermeture.",
    ecrans: ["Ouvrir une session", "Scanner", "Rapport"],
    icone: QrCode,
  },
  {
    titre: "Projets",
    corps: "Semaines projets, équipes et tableau de suivi partagé.",
    ecrans: ["Semaines", "Tableau", "Post-its"],
    icone: FolderKanban,
  },
  {
    titre: "Planning",
    corps: "Disponibilités des intervenants et emploi du temps par classe.",
    ecrans: ["Emploi du temps", "Disponibilités", "Planning"],
    icone: CalendarDays,
  },
  {
    titre: "Carrière et alternance",
    corps: "Offres, événements et livret de suivi entre l'école, l'apprenti et l'entreprise.",
    ecrans: ["Job board", "Événements", "Espace alternance"],
    icone: Briefcase,
  },
  {
    titre: "Support",
    corps: "Chaque demande devient un ticket suivi. Les réponses utiles alimentent la FAQ.",
    ecrans: ["Tickets", "Kanban", "FAQ"],
    icone: LifeBuoy,
  },
  {
    titre: "Documents",
    corps: "Une arborescence commune, chaque dossier avec ses droits d'accès.",
    ecrans: ["Arborescence", "Droits par rôle"],
    icone: FolderOpen,
  },
  {
    titre: "Actualités",
    corps: "Les annonces de l'école, visibles par tous les profils.",
    ecrans: ["Fil d'actualités", "Publication"],
    icone: Newspaper,
  },
  {
    titre: "Communication",
    corps: "Canaux internes réservés à l'équipe pédagogique et administrative.",
    ecrans: ["Messagerie staff", "Canaux"],
    icone: MessageSquare,
  },
  {
    titre: "Espace parent",
    corps: "Le suivi de son enfant et une messagerie directe avec l'école.",
    ecrans: ["Mon enfant", "Messages école"],
    icone: UserRound,
  },
  {
    titre: "Administration",
    corps: "Comptes, rôles, affectations et annuaire de l'établissement.",
    ecrans: ["Comptes", "Rôles", "Annuaire"],
    icone: ShieldCheck,
  },
  {
    titre: "Accès et sessions",
    corps: "Connexion, profils et permissions chargées à l'ouverture de session.",
    ecrans: ["Connexion", "Profil", "Permissions"],
    icone: KeyRound,
  },
];

/* Libelles issus de ROLE_LABELS, ecrans issus de la navigation par role.
   Couleurs identiques aux acces rapides de la page de connexion. */
const PROFILS = [
  {
    role: "Élève",
    pastille: "bg-[#89aae6]/15 text-[#3685b5] border-[#89aae6]/30",
    voit: ["Cours", "Projets", "Mes notes", "Carrière", "Actualités", "Support"],
    resume: "Sa scolarité, ses notes, son émargement.",
  },
  {
    role: "Professeur",
    pastille: "bg-[#ac80a0]/15 text-[#ac80a0] border-[#ac80a0]/30",
    voit: ["Emploi du temps", "Mes classes", "Projets", "Disponibilités", "Messagerie staff"],
    resume: "Ses classes, l'appel, la saisie des notes.",
  },
  {
    role: "Responsable pédagogique",
    pastille: "bg-purple-50 text-purple-700 border-purple-200",
    voit: ["Classes", "Cours", "Notes & moyennes", "Documents", "Job board", "Événements"],
    resume: "Toute la pédagogie d'une promotion.",
  },
  {
    role: "Secrétariat",
    pastille: "bg-amber-50 text-amber-700 border-amber-200",
    voit: ["Documents", "Support", "Job board", "Événements", "Actualités"],
    resume: "Les tickets, les documents, la vie de l'école.",
  },
  {
    role: "Direction",
    pastille: "bg-[#0471a6]/10 text-[#0471a6] border-[#0471a6]/30",
    voit: ["Administration", "Planning", "Documents", "Support", "Messagerie staff"],
    resume: "Les comptes, les droits, le planning.",
  },
  {
    role: "Tuteur professionnel",
    pastille: "bg-emerald-50 text-emerald-700 border-emerald-200",
    voit: ["Espace alternance", "Actualités"],
    resume: "Le livret de son apprenti. Rien d'autre.",
  },
  {
    role: "Parent d'élève",
    pastille: "bg-slate-100 text-slate-700 border-slate-200",
    voit: ["Mon enfant", "Messages école", "Actualités"],
    resume: "La scolarité de son enfant, la messagerie.",
  },
];

const ETAPES_EMARGEMENT = [
  {
    titre: "L'intervenant ouvre la session",
    corps: "Depuis sa classe, en un clic. Un QR code s'affiche à l'écran.",
    icone: QrCode,
  },
  {
    titre: "Les élèves scannent",
    corps: "Avec leur téléphone, sans installer d'application. La liste se remplit en direct.",
    icone: ScanLine,
  },
  {
    titre: "Le rapport est prêt",
    corps: "À la fermeture, les absences sont nominatives, archivées par session, exportables.",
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

export default function PresentationPage() {
  return (
    <div className="min-h-[100dvh] bg-[#F1F5F9] font-sans text-[#1E293B]">
      <LandingNav />

      <main id="contenu" className="mx-auto max-w-[1448px] px-4 pt-6 md:px-6">
        {/* Hero: deux cartes cote a cote, comme la page de connexion. */}
        <section className="grid gap-4 md:gap-6 lg:grid-cols-2">
          <div
            className="flex flex-col justify-between rounded-[28px] border border-[#E2E8F0] bg-white p-7 md:p-10 lg:p-12"
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <div>
              <p className="inline-flex h-8 items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[12px] font-semibold text-[#6b7a90]">
                Plateforme de gestion scolaire
              </p>
              <h1 className="font-heading mt-6 text-[36px] leading-[1.05] font-bold tracking-tight text-balance text-[#1E293B] md:text-[48px] lg:text-[56px]">
                Toute la vie de l&apos;école, dans un seul outil.
              </h1>
              <p className="mt-5 max-w-[50ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[17px]">
                Scolarité, pédagogie, alternance et présences. Chaque profil
                ouvre la plateforme et trouve ce qui le concerne, sans rien
                voir du reste.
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

            <div className="mt-10 border-t border-[#E2E8F0] pt-6">
              <p className="text-[12px] font-semibold tracking-wide text-slate-400 uppercase">
                Un tableau de bord par profil
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {PROFILS.map((profil) => (
                  <li
                    key={profil.role}
                    className={`inline-flex h-8 items-center rounded-lg border px-3 text-[12px] font-semibold ${profil.pastille}`}
                  >
                    {profil.role}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Panneau sombre: apercu du produit en chips verre depoli. */}
          <div className="relative min-h-[520px] overflow-hidden rounded-[28px] bg-[#0F172A] p-6 md:p-8 lg:min-h-0">
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={GRILLE_POINTS}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,163,224,0.18) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <div className="relative flex h-full flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div
                  className="rounded-lg border p-4 font-mono text-[11px] leading-relaxed"
                  style={VERRE}
                >
                  <div className="mb-3 flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-red-500/60" />
                    <span className="size-2.5 rounded-full bg-yellow-400/60" />
                    <span className="size-2.5 rounded-full bg-emerald-400/60" />
                  </div>
                  <div>
                    <span className="text-[#00A3E0]">const</span>
                    <span className="text-white"> session </span>
                    <span className="text-slate-400">= </span>
                    <span className="text-emerald-400">await </span>
                    <span className="text-white">attendance</span>
                    <span className="text-slate-400">.</span>
                    <span className="text-[#00A3E0]">open</span>
                    <span className="text-slate-400">(classe)</span>
                  </div>
                  <div className="text-slate-500">{"// QR affiché, scan en cours"}</div>
                  <div>
                    <span className="text-purple-400">return</span>
                    <span className="text-white"> report</span>
                    <span className="text-slate-400">.</span>
                    <span className="text-[#00A3E0]">build</span>
                    <span className="text-slate-400">(session)</span>
                  </div>
                </div>

                <div
                  className="hidden shrink-0 rounded-lg border px-3 py-2 sm:block"
                  style={VERRE}
                >
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span
                      className="size-2 rounded-full bg-[#00A3E0]"
                      style={{ boxShadow: "0 0 6px #00A3E0" }}
                      aria-hidden="true"
                    />
                    <span className="text-[#00A3E0]">modules.loaded</span>
                    <span className="text-emerald-400">12</span>
                  </div>
                </div>
              </div>

              {/* Session d'appel illustrative. */}
              <div
                className="mt-auto rounded-xl border p-5"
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

                <div className="mt-4 grid grid-cols-[auto_1fr] gap-4">
                  <div
                    className="grid size-[88px] grid-cols-6 gap-[3px] rounded-lg bg-white p-2"
                    aria-hidden="true"
                  >
                    {QR_MOTIF.map((plein, index) => (
                      <span
                        key={index}
                        className={`rounded-[1px] ${plein ? "bg-[#0F172A]" : "bg-transparent"}`}
                      />
                    ))}
                  </div>
                  <ul className="flex flex-col justify-center gap-1.5">
                    {APERCU_APPEL.map((eleve) => (
                      <li
                        key={eleve.nom}
                        className="flex items-center justify-between text-[12px]"
                      >
                        <span className="text-slate-200">{eleve.nom}</span>
                        {eleve.present ? (
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <Check className="size-3" aria-hidden="true" />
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
          </div>
        </section>

        {/* Portee du produit: quatre chiffres tires du depot. */}
        <section className="mt-4 md:mt-6">
          <Reveal>
            <dl
              className="grid divide-y divide-[#E2E8F0] rounded-[28px] border border-[#E2E8F0] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
              style={{ boxShadow: OMBRE_CARTE }}
            >
              {PORTEE.map((item) => (
                <div key={item.libelle} className="px-7 py-6 md:px-8">
                  <dt className="text-[13px] font-semibold text-[#6b7a90]">
                    {item.libelle}
                  </dt>
                  <dd className="font-heading mt-1 text-[36px] leading-none font-bold tracking-tight text-[#1E293B] tabular-nums">
                    {item.valeur}
                  </dd>
                  <dd className="mt-2 text-[13px] text-slate-500">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Emargement: le module le plus concret, image + trois etapes. */}
        <section id="emargement" className="mt-4 scroll-mt-28 md:mt-6">
          <Reveal>
            <div
              className="grid overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white lg:grid-cols-2"
              style={{ boxShadow: OMBRE_CARTE }}
            >
              <div className="relative min-h-[280px] lg:min-h-[560px]">
                <Image
                  src="/landing/emargement.jpg"
                  alt="Un étudiant présente son téléphone devant un écran d'émargement mural"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7 md:p-10 lg:p-12">
                <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
                  Émargement
                </p>
                <h2 className="font-heading mt-3 text-[30px] leading-tight font-bold tracking-tight text-balance text-[#1E293B] md:text-[38px]">
                  L&apos;appel prend le temps d&apos;un scan.
                </h2>
                <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed font-medium text-[#6b7a90] md:text-[16px]">
                  Plus de feuille qui circule, plus de saisie le soir. La
                  présence est enregistrée au moment où elle se produit.
                </p>
                <ol className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                  {ETAPES_EMARGEMENT.map((etape, index) => {
                    const Icone = etape.icone;
                    return (
                      <li key={etape.titre} className="flex gap-4 py-5">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#89aae6]/20 text-[#3685b5]">
                          <Icone className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-[#1E293B]">
                            <span className="mr-2 text-slate-400 tabular-nums">
                              {index + 1}.
                            </span>
                            {etape.titre}
                          </p>
                          <p className="mt-1 text-[14px] leading-relaxed text-[#6b7a90]">
                            {etape.corps}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Modules: une carte, douze cellules separees par des filets. */}
        <section id="modules" className="mt-4 scroll-mt-28 md:mt-6">
          <div
            className="rounded-[28px] border border-[#E2E8F0] bg-white"
            style={{ boxShadow: OMBRE_CARTE }}
          >
            <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-7 md:flex-row md:items-end md:justify-between md:p-10 lg:px-12">
              <div>
                <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
                  Modules
                </p>
                <h2 className="font-heading mt-3 max-w-[20ch] text-[30px] leading-tight font-bold tracking-tight text-balance text-[#1E293B] md:text-[38px]">
                  Douze modules, activés selon les droits de chacun.
                </h2>
              </div>
              <p className="max-w-[40ch] text-[15px] leading-relaxed font-medium text-[#6b7a90]">
                Un module apparaît dans le menu seulement si le profil a la
                permission correspondante.
              </p>
            </div>

            {/* Filets entre cellules: gap de 1px sur fond gris, cellules blanches. */}
            <Reveal className="grid gap-px overflow-hidden rounded-b-[28px] bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((module) => {
                const Icone = module.icone;
                return (
                  <div
                    key={module.titre}
                    className="bg-white p-7 md:p-8 lg:px-10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#89aae6]/20 text-[#3685b5]">
                        <Icone className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-[18px] font-bold tracking-tight text-[#1E293B]">
                        {module.titre}
                      </h3>
                    </div>
                    <p className="mt-4 text-[14px] leading-relaxed text-[#6b7a90]">
                      {module.corps}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {module.ecrans.map((ecran) => (
                        <li
                          key={ecran}
                          className="inline-flex h-7 items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-[12px] font-medium text-slate-600"
                        >
                          {ecran}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>

        {/* Profils: tableau des acces par role, sur fond sombre. */}
        <section id="profils" className="mt-4 scroll-mt-28 md:mt-6">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0F172A]">
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={GRILLE_POINTS}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,163,224,0.16) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <div className="relative p-7 md:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="text-[12px] font-semibold tracking-wide text-[#00A3E0] uppercase">
                    Profils
                  </p>
                  <h2 className="font-heading mt-3 text-[30px] leading-tight font-bold tracking-tight text-balance text-white md:text-[38px]">
                    Chacun voit ce qui le regarde.
                  </h2>
                  <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-slate-400">
                    Les droits ne sont pas une option d&apos;affichage. Ils
                    sont appliqués par la base de données, ligne par ligne, et
                    le menu ne montre que les écrans autorisés.
                  </p>
                  <div
                    className="mt-8 hidden rounded-lg border p-4 font-mono text-[11px] leading-relaxed lg:block"
                    style={VERRE}
                  >
                    <div>
                      <span className="text-[#00A3E0]">const</span>
                      <span className="text-white"> role </span>
                      <span className="text-slate-400">= </span>
                      <span className="text-emerald-400">await </span>
                      <span className="text-white">auth</span>
                      <span className="text-slate-400">.</span>
                      <span className="text-[#00A3E0]">getMyRole</span>
                      <span className="text-slate-400">()</span>
                    </div>
                    <div className="text-slate-500">{"// menu filtré par permission"}</div>
                    <div>
                      <span className="text-purple-400">return</span>
                      <span className="text-white"> nav</span>
                      <span className="text-slate-400">.</span>
                      <span className="text-[#00A3E0]">forRole</span>
                      <span className="text-slate-400">(role)</span>
                    </div>
                  </div>
                </div>

                <Reveal className="lg:col-span-8">
                  <ul
                    className="divide-y rounded-xl border"
                    style={{
                      background: "rgba(17,24,39,0.82)",
                      backdropFilter: "blur(12px)",
                      borderColor: "rgba(255,255,255,0.09)",
                      boxShadow: "0 8px 32px rgba(0,163,224,0.08)",
                    }}
                  >
                    {PROFILS.map((profil) => (
                      <li
                        key={profil.role}
                        className="grid gap-3 border-white/[0.08] px-5 py-4 md:grid-cols-[200px_1fr] md:items-start md:gap-6 md:px-6"
                      >
                        <div>
                          <span
                            className={`inline-flex h-7 items-center rounded-lg border px-2.5 text-[12px] font-semibold ${profil.pastille}`}
                          >
                            {profil.role}
                          </span>
                          <p className="mt-2 text-[12px] leading-snug text-slate-400">
                            {profil.resume}
                          </p>
                        </div>
                        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                          {profil.voit.map((ecran) => (
                            <li
                              key={ecran}
                              className="inline-flex items-center gap-1.5 text-[13px] text-slate-200"
                            >
                              <Check
                                className="size-3.5 text-[#00A3E0]"
                                aria-hidden="true"
                              />
                              {ecran}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Appel a l'action final, image du hall + carte blanche. */}
        <section className="mt-4 md:mt-6">
          <Reveal>
            <div
              className="grid overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white lg:grid-cols-12"
              style={{ boxShadow: OMBRE_CARTE }}
            >
              <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-7 lg:p-12">
                <h2 className="font-heading max-w-[18ch] text-[30px] leading-tight font-bold tracking-tight text-balance text-[#1E293B] md:text-[38px]">
                  Prenez la main sur la plateforme.
                </h2>
                <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed font-medium text-[#6b7a90] md:text-[16px]">
                  Connectez-vous avec votre compte établissement. Le tableau de
                  bord se charge avec les modules de votre profil.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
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
              </div>
              <div className="relative min-h-[240px] lg:col-span-5 lg:min-h-[360px]">
                <Image
                  src="/landing/hall.jpg"
                  alt="Étudiants circulant dans le hall d'un bâtiment d'enseignement supérieur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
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
