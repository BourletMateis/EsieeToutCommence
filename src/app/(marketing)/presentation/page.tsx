import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { LandingNav } from "./_components/LandingNav";
import { Reveal } from "./_components/Reveal";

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

/* Les douze modules de src/modules, regroupes par usage. */
const FAMILLES_MODULES = [
  {
    titre: "Pédagogie et présences",
    resume: "Le quotidien des cours, de l'appel à la note.",
    modules: ["Pédagogie", "Émargement", "Planning", "Projets"],
  },
  {
    titre: "Vie de l'école",
    resume: "Ce qui circule entre les équipes et les élèves.",
    modules: ["Actualités", "Communication", "Documents", "Support"],
  },
  {
    titre: "Alternance et familles",
    resume: "Les partenaires extérieurs, avec un accès borné.",
    modules: ["Carrière et alternance", "Espace parent"],
  },
  {
    titre: "Administration",
    resume: "Les comptes, les droits et les sessions.",
    modules: ["Administration", "Accès et sessions"],
  },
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
    corps:
      "Il choisit la durée, un QR code s'affiche à l'écran de la salle et expire tout seul.",
  },
  {
    titre: "Les élèves scannent",
    corps:
      "Depuis le navigateur du téléphone, sans application. Un appareil ne pointe qu'une fois par session.",
  },
  {
    titre: "Le rapport est prêt",
    corps:
      "Présents, retards et absents sont nominatifs, calculés à la seconde du scan et archivés par session.",
  },
];

/* Garanties lisibles dans le code: src/lib/permissions.ts, les migrations
   (RLS, contrainte d'unicite du pointage) et src/modules/documents/actions.ts. */
const GARANTIES = [
  {
    titre: "Vérifié à chaque page",
    corps: "Le serveur relit les droits avant d'afficher un écran. Sans droit, retour au tableau de bord.",
  },
  {
    titre: "Ajustable par personne",
    corps: "Chaque profil a ses permissions par défaut. La direction peut en accorder ou en retirer une à un compte précis.",
  },
  {
    titre: "Cloisonné jusqu'en base",
    corps: "Les règles d'accès sont aussi appliquées par la base de données, pas seulement par l'interface.",
  },
];

/* Cas d'usage appuyes sur des modules existants: planning genere a partir des
   disponibilites (src/modules/planning/engine.ts), suivi tripartite et livret
   (src/modules/career), rapport d'emargement par session. */
const ETABLISSEMENTS = [
  {
    nom: "Écoles et campus",
    corps:
      "Plusieurs classes, des professeurs partagés entre promotions. Le planning se génère à partir des disponibilités déclarées, l'appel se fait en salle.",
    modules: "Pédagogie, planning, émargement",
  },
  {
    nom: "CFA et centres d'apprentissage",
    corps:
      "L'apprenti dépose son livret, le tuteur en entreprise le valide, le référent suit l'échange. Les trois parties partagent un même fil.",
    modules: "Carrière et alternance, espace tripartite",
  },
  {
    nom: "Chambres consulaires et organismes de formation",
    corps:
      "Des intervenants qui changent, des sessions courtes. Chaque session garde son rapport nominatif, consultable plus tard.",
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

        {/* Emargement: carte sombre, texte a gauche, photo a droite. Les etapes
            apparaissent l'une apres l'autre, dans l'ordre du deroulement. */}
        <Reveal
          id="emargement"
          className="grid scroll-mt-28 overflow-hidden rounded-[28px] bg-[#0F172A] lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-white md:text-[48px]">
              L&apos;appel prend le temps d&apos;un scan.
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-slate-400 md:text-[17px]">
              Plus de feuille qui circule ni de saisie le soir. La présence est
              enregistrée à la seconde où l&apos;élève scanne.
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
                    <p className="mt-1 max-w-[44ch] text-[14px] leading-relaxed text-slate-400">
                      {etape.corps}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="relative min-h-[320px] md:min-h-[440px] lg:min-h-0">
            <Image
              src="/landing/emargement.jpg"
              alt="Un étudiant présente son téléphone devant un écran d'émargement mural"
              fill
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover object-[60%_50%]"
            />
          </div>
        </Reveal>

        {/* Modules: quatre familles, en texte, sans icone. Le filet passe a
            l'accent au survol, la liste apparait en cascade. */}
        <Reveal id="modules" className="scroll-mt-28 py-24 md:py-32">
          <div className="max-w-[720px]">
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[52px]">
              Douze modules, activés selon les droits.
            </h2>
            <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[18px]">
              Un seul compte. Le tableau de bord n&apos;affiche que les modules
              autorisés pour le profil connecté.
            </p>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {FAMILLES_MODULES.map((famille, index) => (
              <Reveal
                key={famille.titre}
                index={index}
                className="group border-t border-[#CBD5E1] pt-5 transition-colors duration-300 hover:border-[#00A3E0]"
              >
                <h3 className="font-heading text-[20px] leading-tight font-bold tracking-tight text-[#1E293B]">
                  {famille.titre}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6b7a90]">
                  {famille.resume}
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-[15px] font-semibold text-[#1E293B]">
                  {famille.modules.map((module) => (
                    <li key={module}>{module}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Profils: carte blanche, les sept roles avec leurs couleurs du login,
            et les trois garanties qui rendent la promesse verifiable. */}
        <Reveal
          id="profils"
          className="grid scroll-mt-28 gap-10 rounded-[28px] border border-[#E2E8F0] bg-white p-8 md:p-12 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:p-16"
        >
          <div>
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[48px]">
              Chacun voit ce qui le regarde.
            </h2>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[17px]">
              Sept profils, des droits vérifiés côté serveur. Un tuteur
              professionnel ne verra jamais la page du secrétariat.
            </p>
            <dl className="mt-10 border-t border-[#E2E8F0]">
              {GARANTIES.map((garantie, index) => (
                <Reveal
                  key={garantie.titre}
                  index={index + 1}
                  className="border-b border-[#E2E8F0] py-5"
                >
                  <dt className="text-[15px] font-semibold text-[#1E293B]">
                    {garantie.titre}
                  </dt>
                  <dd className="mt-1 max-w-[44ch] text-[14px] leading-relaxed text-[#6b7a90]">
                    {garantie.corps}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {PROFILS.map((profil, index) => (
              <Reveal as="li" key={profil.role} index={index}>
                <span
                  className={`inline-flex h-8 items-center rounded-lg border px-3 text-[13px] font-semibold ${profil.pastille}`}
                >
                  {profil.role}
                </span>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#6b7a90]">
                  {profil.resume}
                </p>
              </Reveal>
            ))}
          </ul>
        </Reveal>

        {/* Etablissements: trois cas d'usage en lignes, le nom en grand a
            gauche, l'usage et les modules concernes a droite. */}
        <Reveal id="etablissements" className="scroll-mt-28 py-24 md:py-32">
          <div className="max-w-[720px]">
            <h2 className="font-heading text-[34px] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-[#1E293B] md:text-[52px]">
              Pensé pour les établissements qui forment.
            </h2>
            <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed font-medium text-[#6b7a90] md:text-[18px]">
              Les mêmes modules, activés différemment selon la structure.
              Rien à installer sur les postes.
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
