"use client";

import { useState, type CSSProperties } from "react";
import {
  BookOpenCheck,
  Briefcase,
  CalendarDays,
  ClipboardList,
  FolderOpen,
  GraduationCap,
  LifeBuoy,
  MessageSquare,
  QrCode,
  ScanLine,
  UserRound,
  Users,
} from "lucide-react";
import {
  EcranAdmin,
  EcranCoordinateur,
  EcranEleve,
  EcranEntreprise,
  EcranParent,
  EcranProfesseur,
  EcranStaff,
} from "./EcransProfils";

/* Ce que chaque profil peut faire, d'apres les gardes de role des pages du
   tableau de bord (src/app/dashboard/**). Les libelles de profil viennent
   de ROLE_LABELS. */
type Action = { libelle: string; icone: React.ElementType };
type Profil = {
  id: string;
  libelle: string;
  phrase: string;
  actions: Action[];
  ecran: React.ComponentType;
};

const PROFILS: Profil[] = [
  {
    id: "eleve",
    libelle: "Élève",
    phrase: "Il suit sa scolarité et pointe en salle.",
    ecran: EcranEleve,
    actions: [
      { libelle: "Émarger par QR code", icone: ScanLine },
      { libelle: "Consulter ses notes et son planning", icone: ClipboardList },
      { libelle: "Déposer ses rendus d'alternance", icone: BookOpenCheck },
    ],
  },
  {
    id: "professeur",
    libelle: "Professeur",
    phrase: "Il fait l'appel et note ses classes.",
    ecran: EcranProfesseur,
    actions: [
      { libelle: "Ouvrir une session d'appel", icone: QrCode },
      { libelle: "Saisir les notes de ses cours", icone: ClipboardList },
      { libelle: "Déclarer ses disponibilités", icone: CalendarDays },
    ],
  },
  {
    id: "coordinateur",
    libelle: "Responsable pédagogique",
    phrase: "Il pilote la pédagogie d'une promotion.",
    ecran: EcranCoordinateur,
    actions: [
      { libelle: "Suivre les moyennes de la promotion", icone: ClipboardList },
      { libelle: "Composer les classes et les cours", icone: GraduationCap },
      { libelle: "Gérer les comptes et les documents", icone: FolderOpen },
    ],
  },
  {
    id: "staff",
    libelle: "Secrétariat",
    phrase: "Il traite les demandes et la vie de l'école.",
    ecran: EcranStaff,
    actions: [
      { libelle: "Traiter les tickets de support", icone: LifeBuoy },
      { libelle: "Publier documents et actualités", icone: FolderOpen },
      { libelle: "Gérer les comptes utilisateurs", icone: Users },
    ],
  },
  {
    id: "admin",
    libelle: "Direction",
    phrase: "Elle administre l'établissement.",
    ecran: EcranAdmin,
    actions: [
      { libelle: "Créer les comptes et les droits", icone: Users },
      { libelle: "Générer le planning de l'école", icone: CalendarDays },
      { libelle: "Valider les livrets d'alternance", icone: BookOpenCheck },
    ],
  },
  {
    id: "entreprise",
    libelle: "Tuteur professionnel",
    phrase: "Il suit son apprenti, rien d'autre.",
    ecran: EcranEntreprise,
    actions: [
      { libelle: "Valider les rendus de l'apprenti", icone: BookOpenCheck },
      { libelle: "Échanger avec l'école en tripartite", icone: MessageSquare },
      { libelle: "Publier une offre sur le Job Board", icone: Briefcase },
    ],
  },
  {
    id: "parent",
    libelle: "Parent d'élève",
    phrase: "Il suit la scolarité de son enfant.",
    ecran: EcranParent,
    actions: [
      { libelle: "Voir les notes et les absences", icone: UserRound },
      { libelle: "Recevoir les messages de l'école", icone: MessageSquare },
    ],
  },
];

const cascade = (index: number) => ({ "--i": index }) as CSSProperties;

export function ApercuProfils() {
  const [actif, setActif] = useState(PROFILS[0]);
  const Ecran = actif.ecran;

  return (
    <div className="grid min-w-0 gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
      {/* Selecteur de profil: liste verticale sur grand ecran, rangee
          defilante sur mobile. Le profil actif en couleur. */}
      <div className="min-w-0">
        <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[48px]">
          Chacun voit ce qui le regarde.
        </h2>
        <p className="mt-5 max-w-[34ch] text-[16px] leading-relaxed font-medium text-[#5c6b80] md:text-[17px]">
          Un seul compte par personne. Choisissez un profil pour voir son
          écran et ce qu&apos;il peut faire.
        </p>
        <div
          role="tablist"
          aria-label="Profils"
          className="mt-8 flex flex-col border-t border-[#E2E8F0] lg:mt-10"
        >
          {PROFILS.map((profil) => {
            const selectionne = profil.id === actif.id;
            return (
              <button
                key={profil.id}
                type="button"
                role="tab"
                aria-selected={selectionne}
                aria-controls={`profil-${profil.id}`}
                onClick={() => setActif(profil)}
                className={`flex min-h-12 w-full items-center justify-between gap-4 border-b border-[#E2E8F0] text-left text-[15px] font-semibold transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none lg:text-[16px] ${
                  selectionne
                    ? "text-[#00A3E0]"
                    : "text-[#1E293B] hover:text-[#00A3E0]"
                }`}
              >
                {profil.libelle}
                <span
                  className={`size-1.5 shrink-0 rounded-full bg-[#00A3E0] transition-opacity duration-200 ${selectionne ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Ecran cle du profil a gauche, ses actions a droite. Le tout se
          redessine en cascade a chaque changement. */}
      <div
        key={actif.id}
        id={`profil-${actif.id}`}
        role="tabpanel"
        aria-label={`Profil ${actif.libelle}`}
        className="grid min-w-0 gap-8 rounded-2xl bg-[#F1F5F9] p-6 md:grid-cols-[minmax(0,320px)_1fr] md:items-center md:gap-10 md:p-10"
      >
        <div className="landing-enter-media mx-auto w-full max-w-[320px]">
          <Ecran />
        </div>
        <div className="min-w-0">
          <p
            className="landing-enter font-heading text-[24px] leading-tight font-bold tracking-tight text-[#1E293B] md:text-[28px]"
            style={cascade(0)}
          >
            {actif.phrase}
          </p>
          <ul className="mt-6 md:mt-8">
            {actif.actions.map((action, index) => {
              const Icone = action.icone;
              return (
                <li
                  key={action.libelle}
                  style={cascade(index + 1)}
                  className="landing-enter flex items-center gap-4 border-t border-[#CBD5E1] py-4 text-[15px] font-semibold text-[#1E293B] last:border-b last:border-b-[#CBD5E1] md:text-[16px]"
                >
                  <Icone
                    className="size-5 shrink-0 text-[#00A3E0]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {action.libelle}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
