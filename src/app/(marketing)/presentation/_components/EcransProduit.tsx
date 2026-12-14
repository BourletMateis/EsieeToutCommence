/**
 * Les sept ecrans du produit, un par profil.
 *
 * Partages entre les onglets de la page d'accueil et la page « Ce que chaque
 * profil peut faire »: un seul jeu d'ecrans, deux mises en page.
 *
 * DONNEES: matieres, classes, noms, examens et tickets proviennent de
 * `supabase/seed.sql`, pour que la vitrine dise la meme chose que le produit.
 * Les moyennes sont un instantane du jeu de demonstration (les notes y sont
 * tirees au sort a chaque seed): valeurs plausibles, pas des mesures.
 *
 * MISE EN PAGE: chaque ecran a sa propre forme. Sept listes a filets
 * identiques donnaient sept fois la meme image; ici la structure porte le
 * propos du profil (une note dominante, un compte a rebours, un graphe...).
 */

export const CARTE_ECRAN =
  "flex h-full flex-col overflow-hidden rounded-lg border border-[#E1E8F2] bg-white shadow-[0_12px_28px_rgba(15,35,64,0.07)]";
const ENTETE =
  "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#EDF2F8] px-5 py-3.5";
const TITRE_ECRAN = "text-[15px] font-bold";
const META = "text-[13px] text-[#5A6B85]";
const PASTILLE =
  "rounded-lg px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap";

/** Etats de suivi, alignes sur les statuts du produit. */
const ETAT = {
  ouvert: "bg-[#FBE9E9] text-[#A32020]",
  encours: "bg-[#FCF2E0] text-[#8A5A00]",
  clos: "bg-[#E7F3EA] text-[#1F6B34]",
} as const;

/** Note sur 20, format identique a celui de l'application. */
function Note({ valeur, fort = false }: Readonly<{ valeur: string; fort?: boolean }>) {
  return (
    <span className="tabular-nums whitespace-nowrap">
      <span className={fort ? "font-extrabold text-[#1A5FD0]" : "font-semibold"}>
        {valeur}
      </span>
      <span className="text-[13px] font-medium text-[#5A6B85]">/20</span>
    </span>
  );
}

/* Ecran 1: une note dominante, puis le detail par matiere en deux colonnes.
   Valeurs relevees sur le compte de demonstration (Lucas Martin, SLAM 2). */
function EcranEleve() {
  const matieres = [
    { nom: "Développement web", note: "14.4" },
    { nom: "Droit informatique", note: "14.3" },
    { nom: "Anglais", note: "12.2" },
    { nom: "Bases de données", note: "12.0" },
    { nom: "Mathématiques", note: "11.5" },
    { nom: "Algorithmique", note: "11.1" },
  ];

  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Mes notes</span>
        <span className={META}>BTS SIO SLAM 2, promo 2026</span>
      </div>

      <div className="flex items-baseline gap-3 px-5 pt-5 pb-4">
        <span className="text-[38px] leading-none font-extrabold tracking-[-0.03em] tabular-nums text-[#1A5FD0]">
          12.59
        </span>
        <span className="text-[15px] font-semibold text-[#5A6B85]">/20</span>
        <span className="ml-auto text-[13px] text-[#5A6B85]">
          6 matières notées
        </span>
      </div>

      <div className="grid grid-cols-1 px-5 sm:grid-cols-2 sm:gap-x-10">
        {matieres.map((m) => (
          <div
            key={m.nom}
            className="flex items-baseline justify-between gap-3 border-t border-[#F2F6FB] py-2.5 text-[14px]"
          >
            <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[#3E4E68]">
              {m.nom}
            </span>
            <span className="text-[15px]">
              <Note valeur={m.note} />
            </span>
          </div>
        ))}
      </div>

      <p className="mt-auto m-0 px-5 pt-4 pb-4 text-[13px] text-[#5A6B85]">
        Chaque note porte son coefficient et sa date de saisie.
      </p>
    </div>
  );
}

/* Ecran 2: l'appel en cours. Le compte a rebours est le sujet, pas une
   vignette de QR code dessinee a la main. */
function EcranProfesseur() {
  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Appel en cours</span>
        <span className={META}>Algorithmique, BTS SIO SLAM 2</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-[#EDF2F8]">
        <div className="bg-white px-5 py-5">
          <div className="text-[13px] text-[#5A6B85]">
            Expiration du QR code
          </div>
          <div className="mt-1.5 text-[30px] leading-none font-extrabold tracking-[-0.02em] tabular-nums text-[#1A5FD0]">
            04:58
          </div>
        </div>
        <div className="bg-white px-5 py-5">
          <div className="text-[13px] text-[#5A6B85]">Pointages reçus</div>
          <div className="mt-1.5 text-[30px] leading-none font-extrabold tracking-[-0.02em] tabular-nums">
            18
            <span className="text-[17px] font-semibold text-[#5A6B85]">
              {" "}
              sur 20
            </span>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-[#EDF2F8] px-5 py-4">
        <p className="m-0 text-[13px] text-[#5A6B85]">
          Le code expire seul. Un seul pointage par appareil, sans application à
          installer.
        </p>
      </div>
    </div>
  );
}

/* Ecran 3: la seule visualisation chiffree de la serie. */
function EcranResponsable() {
  const matieres = [
    { label: "Algo.", valeur: 11.1 },
    { label: "Maths", valeur: 11.5 },
    { label: "BDD", valeur: 12.0 },
    { label: "Anglais", valeur: 12.2 },
    { label: "Droit", valeur: 14.3 },
    { label: "Dév.", valeur: 14.4 },
  ];

  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Moyennes par matière</span>
        <span className={META}>BTS SIO SLAM 2, promo 2026</span>
      </div>

      {/* La piste a une hauteur explicite: un pourcentage ne se resout pas
          contre un parent en `flex-1`, les barres tomberaient a zero. */}
      <div className="flex items-end gap-3 px-5 pt-5 pb-4 sm:gap-5">
        {matieres.map((m) => (
          <div key={m.label} className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-32 flex-col justify-end">
              <div className="mb-2 text-center text-[12px] font-semibold tabular-nums text-[#3E4E68]">
                {m.valeur.toFixed(1)}
              </div>
              <div
                className="mx-auto w-full max-w-9 rounded-t-sm bg-[#1A5FD0]"
                style={{ height: `${(m.valeur / 20) * 100}%` }}
              />
            </div>
            <div className="mt-2 overflow-hidden text-center text-[12px] text-ellipsis whitespace-nowrap text-[#5A6B85]">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      <p className="m-0 border-t border-[#EDF2F8] px-5 py-4 text-[13px] text-[#5A6B85]">
        Les élèves sous 10 de moyenne remontent en tête de liste.
      </p>
    </div>
  );
}

/* Ecran 4: la file d'attente du secretariat. Sujets repris des tickets de
   demonstration. Un seul filet entre deux lignes, pas un filet par ligne. */
function EcranSecretariat() {
  const demandes = [
    {
      sujet: "Demande attestation de scolarité",
      categorie: "Pédagogie",
      depuis: "il y a 1 jour",
      etat: "Ouvert",
      style: ETAT.ouvert,
    },
    {
      sujet: "Affichage notes sur mobile",
      categorie: "Informatique",
      depuis: "il y a 3 jours",
      etat: "En cours",
      style: ETAT.encours,
    },
    {
      sujet: "Imprimante en panne salle B201",
      categorie: "Bâtiment",
      depuis: "il y a 1 jour",
      etat: "Ouvert",
      style: ETAT.ouvert,
    },
  ];

  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Demandes de support</span>
        <span className={META}>4 ouvertes, 4 en cours</span>
      </div>

      <div className="divide-y divide-[#F2F6FB]">
        {demandes.map((d) => (
          <div
            key={d.sujet}
            className="flex items-start justify-between gap-3 px-5 py-3.5"
          >
            <div className="min-w-0">
              <div className="overflow-hidden text-[14px] font-semibold text-ellipsis whitespace-nowrap">
                {d.sujet}
              </div>
              <div className="mt-0.5 text-[12px] text-[#5A6B85]">
                {d.categorie}, {d.depuis}
              </div>
            </div>
            <span className={`${PASTILLE} ${d.style}`}>{d.etat}</span>
          </div>
        ))}
      </div>

      <p className="mt-auto m-0 border-t border-[#EDF2F8] px-5 py-4 text-[13px] text-[#5A6B85]">
        Chaque demande garde son auteur, sa date et son fil de réponses.
      </p>
    </div>
  );
}

/* Ecran 5: la direction voit des volumes, pas trois lignes de tableau. */
function EcranDirection() {
  const roles = [
    { role: "Élèves", nombre: 80, modules: "6 modules" },
    { role: "Professeurs", nombre: 7, modules: "5 modules" },
    { role: "Tuteurs", nombre: 5, modules: "2 modules" },
    { role: "Administration", nombre: 2, modules: "8 modules" },
  ];

  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Comptes et droits</span>
        <span className={META}>4 classes, promo 2026</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-[#EDF2F8]">
        {roles.map((r) => (
          <div key={r.role} className="bg-white px-5 py-4">
            <div className="text-[26px] leading-none font-extrabold tracking-[-0.02em] tabular-nums">
              {r.nombre}
            </div>
            <div className="mt-1.5 text-[14px] font-semibold">{r.role}</div>
            <div className="mt-0.5 text-[12px] text-[#5A6B85]">{r.modules}</div>
          </div>
        ))}
      </div>

      <p className="mt-auto m-0 border-t border-[#EDF2F8] px-5 py-4 text-[13px] text-[#5A6B85]">
        Retirer un module à un rôle ferme l&apos;accès dès la requête suivante.
      </p>
    </div>
  );
}

/* Ecran 6: le livret d'apprentissage, dans l'ordre chronologique. */
function EcranTuteur() {
  const periodes = [
    {
      titre: "Migration PostgreSQL 16",
      periode: "Janvier à mars 2026",
      etat: "Validé",
      style: ETAT.clos,
    },
    {
      titre: "Refonte API authentification",
      periode: "Novembre 2025 à janvier 2026",
      etat: "Validé",
      style: ETAT.clos,
    },
    {
      titre: "Découverte de la stack",
      periode: "Septembre à novembre 2025",
      etat: "À relire",
      style: ETAT.encours,
    },
  ];

  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Livret d&apos;apprentissage</span>
        <span className={META}>Lucas Martin, Nextech SAS</span>
      </div>

      {/* Le filet est porte par la liste et non par chaque element, et la
          liste n'a pas de marge verticale: il court exactement du premier au
          dernier depot, sans depasser dans le rembourrage. */}
      <div className="px-5 py-5">
        <ol className="m-0 flex list-none flex-col gap-4 border-l border-[#E1E8F2]">
          {periodes.map((p) => (
            <li
              key={p.titre}
              className="flex items-start justify-between gap-3 pl-4"
            >
              <div className="min-w-0">
                <div className="overflow-hidden text-[14px] font-semibold text-ellipsis whitespace-nowrap">
                  {p.titre}
                </div>
                <div className="mt-0.5 text-[12px] text-[#5A6B85]">
                  {p.periode}
                </div>
              </div>
              <span className={`${PASTILLE} ${p.style}`}>{p.etat}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-auto m-0 border-t border-[#EDF2F8] px-5 py-4 text-[13px] text-[#5A6B85]">
        Le tuteur voit son apprenti, jamais les notes ni les autres alternants.
      </p>
    </div>
  );
}

/* Ecran 7: le strict necessaire, en lecture seule. */
function EcranParent() {
  return (
    <div className={CARTE_ECRAN}>
      <div className={ENTETE}>
        <span className={TITRE_ECRAN}>Suivi de scolarité</span>
        <span className={META}>Lecture seule</span>
      </div>

      <div className="flex items-center gap-3 px-5 py-4">
        <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-[#EAF0FA] text-[14px] font-bold text-[#1A5FD0]">
          ER
        </span>
        <span className="min-w-0">
          <span className="block text-[16px] font-semibold">Emma Rousseau</span>
          <span className="block text-[12px] text-[#5A6B85]">
            BTS SIO SLAM 2
          </span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-[#EDF2F8] bg-[#EDF2F8]">
        <div className="bg-white px-5 py-4">
          <div className="text-[13px] text-[#5A6B85]">Moyenne générale</div>
          <div className="mt-1.5 text-[26px] leading-none font-extrabold tracking-[-0.02em]">
            <Note valeur="13.8" fort />
          </div>
        </div>
        <div className="bg-white px-5 py-4">
          <div className="text-[13px] text-[#5A6B85]">Absences du semestre</div>
          <div className="mt-1.5 text-[26px] leading-none font-extrabold tracking-[-0.02em] tabular-nums">
            2
            <span className="text-[15px] font-semibold text-[#5A6B85]">
              {" "}
              justifiées
            </span>
          </div>
        </div>
      </div>

      <p className="mt-auto m-0 border-t border-[#EDF2F8] px-5 py-4 text-[13px] text-[#5A6B85]">
        Aucun accès aux messages de classe ni aux autres élèves.
      </p>
    </div>
  );
}

/** Identifiants alignes sur les ancres de la page profils. */
export const ECRANS: Record<string, () => React.JSX.Element> = {
  eleve: EcranEleve,
  professeur: EcranProfesseur,
  responsable: EcranResponsable,
  secretariat: EcranSecretariat,
  direction: EcranDirection,
  tuteur: EcranTuteur,
  parent: EcranParent,
};
