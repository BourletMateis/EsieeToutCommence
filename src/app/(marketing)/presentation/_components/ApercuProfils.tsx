"use client";

import { useState, type CSSProperties } from "react";
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  ClipboardList,
  Clock,
  FolderKanban,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Newspaper,
  UserRound,
  Users,
} from "lucide-react";

/* Menu du tableau de bord par profil, recopie de getNavSections dans
   src/modules/auth/components/DashboardSidebar.tsx (memes libelles, memes
   icones). Les libelles de profil viennent de ROLE_LABELS. */
type Entree = { libelle: string; icone: React.ElementType };
type Section = { titre: string; entrees: Entree[] };
type Profil = { id: string; libelle: string; phrase: string; sections: Section[] };

const ACCUEIL: Entree = { libelle: "Accueil", icone: LayoutDashboard };
const ANNUAIRE: Entree = { libelle: "Annuaire", icone: Users };
const ACTUALITES: Entree = { libelle: "Actualités", icone: Newspaper };
const MESSAGERIE: Entree = { libelle: "Messagerie staff", icone: MessageSquare };
const DOCUMENTS: Entree = { libelle: "Documents", icone: FolderOpen };
const JOB_BOARD: Entree = { libelle: "Job Board", icone: Briefcase };
const EVENEMENTS: Entree = { libelle: "Événements", icone: BookOpen };
const PROJETS: Entree = { libelle: "Projets", icone: FolderKanban };

const PROFILS: Profil[] = [
  {
    id: "eleve",
    libelle: "Élève",
    phrase: "Ses cours, ses notes, ses projets. Il pointe depuis l'accueil.",
    sections: [
      { titre: "Principal", entrees: [ACCUEIL, ANNUAIRE] },
      {
        titre: "Pédagogie",
        entrees: [
          { libelle: "Cours", icone: BookOpen },
          PROJETS,
          { libelle: "Mes notes", icone: ClipboardList },
        ],
      },
      {
        titre: "Vie scolaire",
        entrees: [
          { libelle: "Carrière", icone: Briefcase },
          ACTUALITES,
          { libelle: "Support", icone: LifeBuoy },
        ],
      },
    ],
  },
  {
    id: "professeur",
    libelle: "Professeur",
    phrase: "Ses classes, son emploi du temps, l'appel en salle.",
    sections: [
      { titre: "Principal", entrees: [ACCUEIL, ANNUAIRE] },
      {
        titre: "Pédagogie",
        entrees: [
          { libelle: "Emploi du temps", icone: CalendarDays },
          { libelle: "Mes classes", icone: GraduationCap },
          PROJETS,
        ],
      },
      { titre: "Communication", entrees: [ACTUALITES, MESSAGERIE] },
      {
        titre: "Paramètres",
        entrees: [{ libelle: "Mes disponibilités", icone: Clock }],
      },
    ],
  },
  {
    id: "coordinateur",
    libelle: "Responsable pédagogique",
    phrase: "Toute la pédagogie d'une promotion, notes comprises.",
    sections: [
      { titre: "Principal", entrees: [ACCUEIL, ANNUAIRE] },
      {
        titre: "Pédagogie",
        entrees: [
          { libelle: "Classes", icone: GraduationCap },
          { libelle: "Cours", icone: BookOpen },
          PROJETS,
          { libelle: "Notes & moyennes", icone: ClipboardList },
        ],
      },
      {
        titre: "Administration",
        entrees: [DOCUMENTS, JOB_BOARD, EVENEMENTS, ACTUALITES, MESSAGERIE],
      },
    ],
  },
  {
    id: "staff",
    libelle: "Secrétariat",
    phrase: "Les documents, les tickets et la vie de l'école.",
    sections: [
      { titre: "Principal", entrees: [ACCUEIL, ANNUAIRE] },
      {
        titre: "Administration",
        entrees: [
          JOB_BOARD,
          EVENEMENTS,
          ACTUALITES,
          DOCUMENTS,
          { libelle: "Support", icone: LifeBuoy },
          MESSAGERIE,
        ],
      },
    ],
  },
  {
    id: "admin",
    libelle: "Direction",
    phrase: "Les comptes, les droits et le planning de l'établissement.",
    sections: [
      { titre: "Principal", entrees: [ACCUEIL, ANNUAIRE] },
      {
        titre: "Administration",
        entrees: [
          { libelle: "Administration", icone: UserRound },
          { libelle: "Planning", icone: CalendarDays },
          DOCUMENTS,
          { libelle: "Support", icone: LifeBuoy },
          ACTUALITES,
        ],
      },
      { titre: "Communication", entrees: [MESSAGERIE] },
    ],
  },
  {
    id: "entreprise",
    libelle: "Tuteur professionnel",
    phrase: "Le livret de son apprenti. Rien d'autre.",
    sections: [
      { titre: "Principal", entrees: [ACCUEIL, ANNUAIRE] },
      {
        titre: "Alternance",
        entrees: [
          { libelle: "Espace alternance", icone: Briefcase },
          ACTUALITES,
        ],
      },
    ],
  },
  {
    id: "parent",
    libelle: "Parent d'élève",
    phrase: "La scolarité de son enfant et la messagerie avec l'école.",
    sections: [
      {
        titre: "Principal",
        entrees: [ACCUEIL, { libelle: "Mon enfant", icone: UserRound }],
      },
      {
        titre: "Communication",
        entrees: [
          { libelle: "Messages école", icone: MessageSquare },
          ACTUALITES,
        ],
      },
    ],
  },
];

const cascade = (index: number) => ({ "--i": index }) as CSSProperties;

export function ApercuProfils() {
  const [actif, setActif] = useState(PROFILS[0]);
  const nbEntrees = actif.sections.reduce((n, s) => n + s.entrees.length, 0);
  let rang = 0;

  return (
    <div className="grid min-w-0 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      {/* Selecteur de profil: liste verticale sur grand ecran, rangee
          defilante sur mobile. Le profil actif en couleur. */}
      <div className="min-w-0">
        <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[48px]">
          Chacun voit ce qui le regarde.
        </h2>
        <p className="mt-5 max-w-[38ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[17px]">
          Choisissez un profil. Le menu à côté est celui du tableau de bord,
          tel qu&apos;il s&apos;affiche pour ce compte.
        </p>
        <div
          role="tablist"
          aria-label="Profils"
          className="-mx-8 mt-8 flex gap-1 overflow-x-auto px-8 pb-1 md:-mx-12 md:px-12 lg:mx-0 lg:mt-10 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-[#E2E8F0] lg:px-0 lg:pb-0"
        >
          {PROFILS.map((profil) => {
            const selectionne = profil.id === actif.id;
            return (
              <button
                key={profil.id}
                type="button"
                role="tab"
                aria-selected={selectionne}
                onClick={() => setActif(profil)}
                className={`flex min-h-11 shrink-0 items-center gap-4 rounded-lg px-3 text-left text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none lg:min-h-12 lg:w-full lg:justify-between lg:rounded-none lg:border-b lg:border-[#E2E8F0] lg:px-0 lg:text-[16px] ${
                  selectionne
                    ? "bg-[#00A3E0]/10 text-[#00A3E0] lg:bg-transparent"
                    : "text-[#1E293B] hover:text-[#00A3E0]"
                }`}
              >
                {profil.libelle}
                <span
                  className={`hidden size-1.5 shrink-0 rounded-full bg-[#00A3E0] transition-opacity duration-200 lg:block ${selectionne ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu du tableau de bord, redessine a chaque changement de profil. */}
      <div className="flex flex-col items-center justify-center rounded-[20px] bg-[#F1F5F9] p-6 md:p-10">
        <div
          key={actif.id}
          className="w-full max-w-[260px] overflow-hidden rounded-3xl border border-slate-200/70 bg-white"
          role="tabpanel"
          aria-label={`Menu du profil ${actif.libelle}`}
        >
          <div className="flex items-center gap-2.5 border-b border-slate-100 px-4 py-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#0471a6]">
              <GraduationCap className="size-[18px] text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm leading-tight font-bold text-[#061826]">
                EsieeToutCommence
              </p>
              <p className="landing-enter truncate text-[11px] leading-tight text-slate-400">
                {actif.libelle}
              </p>
            </div>
          </div>
          <div className="py-3">
            {actif.sections.map((section) => (
              <div key={section.titre}>
                <p className="px-4 py-1.5 text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                  {section.titre}
                </p>
                <ul className="space-y-0.5 px-2">
                  {section.entrees.map((entree) => {
                    const Icone = entree.icone;
                    const premier = rang === 0;
                    const style = cascade(rang++);
                    return (
                      <li
                        key={entree.libelle}
                        style={style}
                        className={`landing-enter flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium ${
                          premier
                            ? "bg-[#0471a6]/10 text-[#0471a6]"
                            : "text-slate-500"
                        }`}
                      >
                        <Icone className="size-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{entree.libelle}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mx-4 mt-1 h-px bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
        <p
          key={`${actif.id}-phrase`}
          className="landing-enter mt-6 max-w-[32ch] text-center text-[14px] leading-relaxed text-[#6b7a90]"
          style={cascade(2)}
        >
          {actif.phrase}{" "}
          <span className="text-[#1E293B] tabular-nums">
            {nbEntrees} entrées de menu.
          </span>
        </p>
      </div>
    </div>
  );
}
