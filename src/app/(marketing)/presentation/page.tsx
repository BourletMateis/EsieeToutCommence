import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LandingNav } from "./_components/LandingNav";
import { Reveal } from "./_components/Reveal";

export const metadata: Metadata = {
  title: "EsieeToutCommence, la plateforme de gestion scolaire",
  description:
    "Scolarité, pédagogie, alternance et émargement dans un seul outil. Chaque profil accède à ce qui le concerne, et rien d'autre.",
};

/* Chiffres vérifiables dans le dépôt, pas des métriques marketing inventées. */
const PORTEE = [
  { valeur: "12", libelle: "modules métier" },
  { valeur: "53", libelle: "écrans" },
  { valeur: "5", libelle: "profils distincts" },
];

const MODULES = [
  {
    titre: "Scolarité et profils",
    corps:
      "Un compte, un rôle, un tableau de bord. Le système charge les modules autorisés et masque le reste.",
  },
  {
    titre: "Espace classe",
    corps:
      "Supports de cours, carnet de notes et fil de discussion, cloisonnés par classe.",
  },
  {
    titre: "Support et FAQ",
    corps:
      "Les demandes deviennent des tickets suivis. Une réponse utile alimente la FAQ publique.",
  },
  {
    titre: "Planning",
    corps:
      "Disponibilités des intervenants, semaines projets et emploi du temps par classe.",
  },
  {
    titre: "Documents",
    corps:
      "Une arborescence partagée avec droits par rôle, consultable depuis le mobile.",
  },
  {
    titre: "Vie de l'école",
    corps:
      "Annonces, canaux internes réservés à l'équipe, et espace dédié aux parents.",
  },
];

const PROFILS = [
  {
    role: "Élève",
    voit: "Ses notes, ses cours, son émargement, ses tickets.",
  },
  {
    role: "Professeur",
    voit: "Ses classes, la saisie des notes, l'ouverture des sessions d'appel.",
  },
  {
    role: "Administration",
    voit: "Le suivi des présences, les tickets, les comptes et les droits.",
  },
  {
    role: "Entreprise",
    voit: "Le livret de son apprenti et l'espace tripartite. Rien de plus.",
  },
  {
    role: "Parent",
    voit: "La scolarité de son enfant et la messagerie avec l'école.",
  },
];

export default function PresentationPage() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <LandingNav />

      <main id="contenu">
        {/* Hero: split asymétrique, le visuel porte la moitié droite. */}
        <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 pt-16 pb-20 md:px-10 lg:grid-cols-12 lg:gap-16 lg:pt-24 lg:pb-28">
          <div className="lg:col-span-6 xl:col-span-5">
            <h1 className="font-heading text-4xl leading-[1.05] font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
              Toute la vie de l&apos;école, dans un seul outil.
            </h1>
            <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
              Scolarité, pédagogie, alternance et présences. Chaque profil ouvre
              la plateforme et trouve ce qui le concerne, sans rien voir du
              reste.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/auth/login"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px"
              >
                Ouvrir la plateforme
              </Link>
              <Link
                href="#modules"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px"
              >
                Voir les modules
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 xl:col-span-7">
            {/* Ratio plus large au-dela de lg: en 1440x900 un format portrait
                pousse les boutons sous la ligne de flottaison. */}
            <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-border sm:aspect-3/2 lg:aspect-5/4">
              <Image
                src="/landing/hall.jpg"
                alt="Étudiants circulant dans le hall d'un bâtiment d'enseignement supérieur"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Portée du produit: trois nombres, sans carte ni bordure. */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10">
            <Reveal className="grid gap-10 sm:grid-cols-3">
              {PORTEE.map((item) => (
                <div key={item.libelle}>
                  <p className="font-heading text-4xl font-bold tracking-tight tabular-nums lg:text-5xl">
                    {item.valeur}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.libelle}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Émargement: le module le plus concret, traité en pleine largeur. */}
        <section
          id="emargement"
          className="scroll-mt-20 border-t border-border bg-muted/40"
        >
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              <Reveal className="lg:col-span-5">
                <h2 className="font-heading text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
                  L&apos;appel prend le temps d&apos;un scan.
                </h2>
                <p className="mt-5 max-w-[52ch] leading-relaxed text-muted-foreground">
                  L&apos;intervenant ouvre une session, les élèves scannent le
                  code affiché. La liste se remplit en direct et le rapport
                  d&apos;absences est prêt à la fermeture.
                </p>
                <dl className="mt-8 space-y-4 border-t border-border pt-8">
                  <div className="flex gap-4">
                    <dt className="w-28 shrink-0 text-sm text-muted-foreground">
                      Côté élève
                    </dt>
                    <dd className="text-sm">
                      Un scan depuis le téléphone, sans installer d&apos;appli.
                    </dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="w-28 shrink-0 text-sm text-muted-foreground">
                      Côté école
                    </dt>
                    <dd className="text-sm">
                      Un rapport nominatif, exportable, archivé par session.
                    </dd>
                  </div>
                </dl>
              </Reveal>

              <Reveal className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
                <div className="relative aspect-3/2 overflow-hidden rounded-xl border border-border">
                  <Image
                    src="/landing/emargement.jpg"
                    alt="Un étudiant présente son téléphone devant un écran d'émargement mural"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Modules: grille en colonnes, chaque entrée séparée par un filet. */}
        <section id="modules" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 lg:py-28">
            <h2 className="font-heading max-w-[20ch] text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
              Douze modules, activés selon vos besoins.
            </h2>

            <Reveal className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((module) => (
                <div
                  key={module.titre}
                  className="border-t border-border pt-5"
                >
                  <h3 className="font-heading text-lg font-medium">
                    {module.titre}
                  </h3>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
                    {module.corps}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Profils: liste en lignes, famille de layout distincte des modules. */}
        <section
          id="profils"
          className="scroll-mt-20 border-t border-border bg-muted/40"
        >
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 lg:py-28">
            <h2 className="font-heading max-w-[22ch] text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
              Chacun voit ce qui le regarde.
            </h2>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-muted-foreground">
              Les droits ne sont pas une option d&apos;affichage. Ils sont
              appliqués par la base de données, ligne par ligne.
            </p>

            <Reveal className="mt-12 divide-y divide-border border-y border-border">
              {PROFILS.map((profil) => (
                <div
                  key={profil.role}
                  className="grid gap-1 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <p className="font-heading font-medium sm:col-span-3">
                    {profil.role}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-9">
                    {profil.voit}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Appel à l'action final. */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 lg:py-24">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="font-heading max-w-[16ch] text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
                Prenez la main sur la plateforme.
              </h2>
              <Link
                href="/auth/login"
                className="inline-flex h-12 shrink-0 items-center justify-center self-start rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px lg:self-auto"
              >
                Se connecter
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
          <p className="font-heading flex min-h-11 items-center font-medium text-foreground">
            EsieeToutCommence
          </p>
          <nav className="flex flex-wrap items-center gap-x-6">
            <Link
              href="/faq"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              FAQ
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              Connexion
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
