import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  FolderKanban,
  FolderOpen,
  GraduationCap,
  KeyRound,
  LifeBuoy,
  MessageSquare,
  Newspaper,
  QrCode,
  UserRound,
  Users,
} from "lucide-react";

import { LandingNav } from "./_components/LandingNav";
import { Reveal } from "./_components/Reveal";
import { ApercuEmargement } from "./_components/ApercuEmargement";
import { ApercuProfils } from "./_components/ApercuProfils";

export const metadata: Metadata = {
  title: "EsieeToutCommence, la plateforme de gestion scolaire",
  description:
    "Scolarité, pédagogie, alternance et émargement dans un seul outil. Chaque profil accède à ce qui le concerne, et rien d'autre.",
};

/* Chiffres verifiables dans le depot: src/modules, src/app, ROLE_LABELS et
   le catalogue de permissions des migrations (41 + 2 pour les documents). */
const PORTEE = [
  { valeur: 12, libelle: "modules métier" },
  { valeur: 54, libelle: "écrans" },
  { valeur: 7, libelle: "profils" },
  { valeur: 43, libelle: "permissions" },
];

/* Les douze modules de src/modules, regroupes par usage, avec les icones du
   menu du tableau de bord (DashboardSidebar). */
const FAMILLES_MODULES = [
  {
    titre: "Pédagogie et présences",
    resume: "De l'appel à la note.",
    modules: [
      { nom: "Pédagogie", icone: GraduationCap },
      { nom: "Émargement", icone: QrCode },
      { nom: "Planning", icone: CalendarDays },
      { nom: "Projets", icone: FolderKanban },
    ],
  },
  {
    titre: "Vie de l'école",
    resume: "Ce qui circule entre les équipes.",
    modules: [
      { nom: "Actualités", icone: Newspaper },
      { nom: "Communication", icone: MessageSquare },
      { nom: "Documents", icone: FolderOpen },
      { nom: "Support", icone: LifeBuoy },
    ],
  },
  {
    titre: "Alternance et familles",
    resume: "Les partenaires extérieurs, sans plus.",
    modules: [
      { nom: "Carrière et alternance", icone: Briefcase },
      { nom: "Espace parent", icone: UserRound },
    ],
  },
  {
    titre: "Administration",
    resume: "Les comptes et les droits.",
    modules: [
      { nom: "Comptes et classes", icone: Users },
      { nom: "Accès et sessions", icone: KeyRound },
    ],
  },
];

const ETAPES_EMARGEMENT = [
  {
    titre: "L'intervenant ouvre la session",
    corps: "Un QR code s'affiche en salle et expire tout seul.",
  },
  {
    titre: "Les élèves scannent",
    corps: "Depuis le téléphone, sans application. Un appareil, un pointage.",
  },
  {
    titre: "Le rapport est prêt",
    corps: "Présents, retards, absents. Nominatif, archivé par session.",
  },
];

/* Garanties lisibles dans le code: src/lib/permissions.ts, les migrations
   (RLS, contrainte d'unicite du pointage) et src/modules/documents/actions.ts. */
const GARANTIES = [
  {
    titre: "Vérifié à chaque page",
    corps: "Le serveur relit les droits avant chaque écran.",
  },
  {
    titre: "Ajustable par personne",
    corps: "La direction accorde ou retire un droit à un compte précis.",
  },
  {
    titre: "Cloisonné jusqu'en base",
    corps: "Les règles d'accès sont aussi appliquées par la base de données.",
  },
];

/* Cas d'usage appuyes sur des modules existants: planning genere a partir des
   disponibilites (src/modules/planning/engine.ts), suivi tripartite et livret
   (src/modules/career), rapport d'emargement par session. */
const ETABLISSEMENTS = [
  {
    nom: "Écoles et campus",
    corps:
      "Des professeurs partagés entre promotions. Le planning se génère à partir des disponibilités, l'appel se fait en salle.",
    modules: "Pédagogie, planning, émargement",
  },
  {
    nom: "CFA et centres d'apprentissage",
    corps:
      "L'apprenti dépose son livret, le tuteur le valide, le référent suit. Un seul fil pour les trois.",
    modules: "Carrière et alternance, espace tripartite",
  },
  {
    nom: "Chambres consulaires et organismes de formation",
    corps:
      "Des intervenants qui changent, des sessions courtes. Chaque session garde son rapport nominatif.",
    modules: "Émargement, documents, communication",
  },
];

/* Boutons: memes dimensions et rayon que la page de connexion. */
const BOUTON_PRINCIPAL =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#00A3E0] px-6 text-[14px] font-bold text-white transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#0092c9] focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none active:translate-y-px";
const LIEN_SECONDAIRE =
  "group inline-flex h-12 items-center gap-1.5 rounded-lg px-3 text-[14px] font-bold text-[#1E293B] transition-colors hover:text-[#00A3E0] focus-visible:ring-3 focus-visible:ring-[#00A3E0]/30 focus-visible:outline-none";
const FLECHE_LIEN =
  "size-4 transition-transform duration-200 group-hover:translate-x-0.5";

/* Rang dans une cascade d'entree ou de reveal (voir globals.css). */
const cascade = (index: number) => ({ "--i": index }) as CSSProperties;

export default function PresentationPage() {
  return (
    <div className="min-h-[100dvh] bg-[#F1F5F9] font-sans text-[#1E293B]">
      <LandingNav />

      <main id="contenu" className="mx-auto max-w-[1448px] px-4 md:px-6">
        {/* Hero: le titre seul sur le fond, puis une photo plein cadre.
            Entree en cascade au chargement: titre, texte, boutons, photo. */}
        <section className="pt-16 md:pt-24 lg:pt-28">
          <h1
            className="landing-enter font-heading mx-auto max-w-[15ch] text-center text-[42px] leading-[1.02] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[64px] lg:text-[80px]"
            style={cascade(0)}
          >
            Toute la vie de l&apos;école, dans un seul outil.
          </h1>
          <p
            className="landing-enter mx-auto mt-6 max-w-[40ch] text-center text-[17px] leading-relaxed font-medium text-[#6b7a90] md:text-[20px]"
            style={cascade(1)}
          >
            Scolarité, pédagogie, alternance et présences. Chaque profil
            trouve ce qui le concerne, rien d&apos;autre.
          </p>
          <div
            className="landing-enter mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-10"
            style={cascade(2)}
          >
            <Link href="/auth/login" className={BOUTON_PRINCIPAL}>
              Se connecter
            </Link>
            <Link href="#modules" className={LIEN_SECONDAIRE}>
              Voir les modules
              <ArrowRight className={FLECHE_LIEN} aria-hidden="true" />
            </Link>
          </div>

          <div className="landing-enter-media relative mt-12 aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0F172A] sm:aspect-[4/3] md:mt-16 lg:aspect-[16/8]">
            <Image
              src="/landing/hall.jpg"
              alt="Trois étudiants traversent le hall d'une école, l'un consulte son téléphone"
              fill
              priority
              sizes="(max-width: 1448px) 100vw, 1400px"
              className="object-cover object-[50%_42%]"
            />
          </div>
        </section>

        {/* Chiffres: quatre nombres, typographie seule. Le compteur est anime
            par le scroll (globals.css), la valeur reelle reste dans le DOM. */}
        <Reveal className="py-20 md:py-28">
          <dl className="mx-auto grid max-w-[1100px] grid-cols-2 gap-y-12 text-center md:grid-cols-4">
            {PORTEE.map((item) => (
              <div key={item.libelle}>
                <dd
                  className="landing-count font-heading relative text-[44px] leading-none font-bold tracking-[-0.02em] text-[#1E293B] tabular-nums md:text-[80px]"
                  style={{ "--n": item.valeur } as CSSProperties}
                >
                  <span className="landing-count-value">{item.valeur}</span>
                </dd>
                <dt className="mt-3 text-[13px] font-semibold text-[#6b7a90] md:text-[16px]">
                  {item.libelle}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Emargement: carte sombre, texte a gauche, apercu du module a droite
            (QR reel et rapport de session, composes depuis les ecrans du
            dashboard). Les etapes apparaissent dans l'ordre du deroulement. */}
        <Reveal
          id="emargement"
          className="grid scroll-mt-28 overflow-hidden rounded-[28px] bg-[#0F172A] lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-white md:text-[48px]">
              L&apos;appel prend le temps d&apos;un scan.
            </h2>
            <p className="mt-5 max-w-[38ch] text-[16px] leading-relaxed text-slate-400 md:text-[17px]">
              Plus de feuille qui circule. La présence est enregistrée à la
              seconde du scan.
            </p>
            <ol className="mt-10 border-t border-white/10">
              {ETAPES_EMARGEMENT.map((etape, index) => (
                <Reveal
                  as="li"
                  key={etape.titre}
                  index={index + 1}
                  className="grid grid-cols-[48px_1fr] gap-4 border-b border-white/10 py-5"
                >
                  <span className="font-heading pt-0.5 text-[15px] font-bold text-[#00A3E0] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[16px] font-semibold text-white">
                      {etape.titre}
                    </p>
                    <p className="mt-1 max-w-[40ch] text-[14px] leading-relaxed text-slate-400">
                      {etape.corps}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <ApercuEmargement />
        </Reveal>

        {/* Modules: quatre familles sur deux colonnes, les modules en grille
            avec leur icone du tableau de bord. Le filet passe a l'accent au
            survol. */}
        <Reveal id="modules" className="scroll-mt-28 py-24 md:py-32">
          <div className="max-w-[720px]">
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[52px]">
              Douze modules, activés selon les droits.
            </h2>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[18px]">
              Un seul compte. Le tableau de bord n&apos;affiche que ce qui est
              autorisé.
            </p>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-14 md:mt-20 md:grid-cols-2 lg:gap-x-16">
            {FAMILLES_MODULES.map((famille, index) => (
              <Reveal
                key={famille.titre}
                index={index}
                className="border-t border-[#CBD5E1] pt-6 transition-colors duration-300 hover:border-[#00A3E0]"
              >
                <h3 className="font-heading text-[24px] leading-tight font-bold tracking-tight text-[#1E293B]">
                  {famille.titre}
                </h3>
                <p className="mt-1.5 text-[15px] text-[#6b7a90]">
                  {famille.resume}
                </p>
                <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
                  {famille.modules.map((module) => {
                    const Icone = module.icone;
                    return (
                      <li
                        key={module.nom}
                        className="flex items-center gap-3 text-[15px] font-semibold text-[#1E293B]"
                      >
                        <Icone
                          className="size-5 shrink-0 text-[#00A3E0]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {module.nom}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Profils: carte blanche. Le visiteur choisit un profil et voit le
            menu reel du tableau de bord. Les trois garanties en pied. */}
        <Reveal
          id="profils"
          className="scroll-mt-28 rounded-[28px] border border-[#E2E8F0] bg-white p-8 md:p-12 lg:p-16"
        >
          <ApercuProfils />
          <dl className="mt-12 grid gap-8 border-t border-[#E2E8F0] pt-8 md:mt-16 md:grid-cols-3 md:pt-10">
            {GARANTIES.map((garantie, index) => (
              <Reveal key={garantie.titre} index={index}>
                <dt className="text-[15px] font-semibold text-[#1E293B]">
                  {garantie.titre}
                </dt>
                <dd className="mt-1 max-w-[30ch] text-[14px] leading-relaxed text-[#6b7a90]">
                  {garantie.corps}
                </dd>
              </Reveal>
            ))}
          </dl>
        </Reveal>

        {/* Etablissements: trois cas d'usage en lignes, le nom en grand a
            gauche, l'usage et les modules concernes a droite. */}
        <Reveal id="etablissements" className="scroll-mt-28 py-24 md:py-32">
          <div className="max-w-[720px]">
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[52px]">
              Pensé pour les établissements qui forment.
            </h2>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[18px]">
              Les mêmes modules, activés selon la structure. Rien à installer.
            </p>
          </div>
          <div className="mt-14 border-t border-[#CBD5E1] md:mt-20">
            {ETABLISSEMENTS.map((etablissement, index) => (
              <Reveal
                key={etablissement.nom}
                index={index}
                className="grid gap-4 border-b border-[#CBD5E1] py-8 md:grid-cols-[5fr_7fr] md:gap-12 md:py-10"
              >
                <h3 className="font-heading max-w-[16ch] text-[24px] leading-[1.1] font-bold tracking-tight text-balance text-[#1E293B] md:text-[30px]">
                  {etablissement.nom}
                </h3>
                <div>
                  <p className="max-w-[52ch] text-[16px] leading-relaxed text-[#1E293B] md:text-[17px]">
                    {etablissement.corps}
                  </p>
                  <p className="mt-3 text-[14px] font-semibold text-[#6b7a90]">
                    {etablissement.modules}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Appel a l'action final: meme intention et meme libelle qu'en tete. */}
        <Reveal className="py-12 text-center md:py-20">
          <h2 className="font-heading mx-auto max-w-[18ch] text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[52px]">
            Connectez-vous avec votre compte établissement.
          </h2>
          <p className="mx-auto mt-5 max-w-[42ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[18px]">
            Le tableau de bord se charge avec les modules de votre profil.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-10">
            <Link href="/auth/login" className={BOUTON_PRINCIPAL}>
              Se connecter
            </Link>
            <Link href="/faq" className={LIEN_SECONDAIRE}>
              Consulter la FAQ
              <ArrowRight className={FLECHE_LIEN} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </main>

      <footer className="mx-auto flex max-w-[1448px] flex-col gap-2 border-t border-[#E2E8F0] px-6 py-8 text-[13px] font-medium text-[#6b7a90] md:flex-row md:items-center md:justify-between md:px-8">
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
