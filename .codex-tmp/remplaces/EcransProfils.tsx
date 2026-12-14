import type { ReactNode } from "react";

/* Mini-ecrans du tableau de bord, un par profil, composes a partir des
   pages reelles (notes, appel, support, administration, livret, enfant).
   Les noms, notes et compteurs sont des exemples. */

function Ecran({
  titre,
  sousTitre,
  children,
}: {
  titre: string;
  sousTitre: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full rounded-3xl border border-slate-200/70 bg-white p-5">
      <p className="text-[16px] font-semibold tracking-tight text-[#0f1a2e]">
        {titre}
      </p>
      <p className="mt-0.5 text-[12px] text-[#5c6b80]">{sousTitre}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Lignes({
  lignes,
}: {
  lignes: { libelle: string; valeur: ReactNode; sous?: string }[];
}) {
  return (
    <ul className="text-[13px]">
      {lignes.map((ligne) => (
        <li
          key={ligne.libelle}
          className="flex items-center justify-between gap-3 border-b border-slate-100 py-2.5 last:border-b-0"
        >
          <span className="min-w-0">
            <span className="block font-medium text-pretty text-slate-800">
              {ligne.libelle}
            </span>
            {ligne.sous && (
              /* slate-500 et non 400: 4,76:1 sur blanc contre 2,56:1. */
              <span className="block text-[11px] text-pretty text-slate-500">
                {ligne.sous}
              </span>
            )}
          </span>
          <span className="shrink-0 tabular-nums">{ligne.valeur}</span>
        </li>
      ))}
    </ul>
  );
}

function Etat({
  ton,
  children,
}: {
  ton: "ok" | "attente" | "alerte" | "neutre";
  children: ReactNode;
}) {
  /* Nuances 700 pour l'ambre et l'emeraude: les 600 tombent a 3,19:1 et
     3,77:1 sur blanc, sous le minimum WCAG AA de 4,5:1. */
  const couleur = {
    ok: "text-emerald-700",
    attente: "text-amber-700",
    alerte: "text-rose-600",
    neutre: "text-slate-500",
  }[ton];
  return <span className={`text-[12px] font-medium ${couleur}`}>{children}</span>;
}

function Chiffres({ valeurs }: { valeurs: [string, string][] }) {
  return (
    <dl className="grid grid-cols-3 gap-3">
      {valeurs.map(([libelle, valeur]) => (
        <div key={libelle} className="rounded-2xl bg-[#F1F5F9] px-3 py-3">
          <dd className="font-heading text-[22px] leading-none font-bold text-[#0f1a2e] tabular-nums">
            {valeur}
          </dd>
          <dt className="mt-1.5 text-[11px] text-[#5c6b80]">{libelle}</dt>
        </div>
      ))}
    </dl>
  );
}

function Bouton({ children }: { children: ReactNode }) {
  return (
    <span className="mt-4 flex h-9 items-center justify-center rounded-lg bg-[#0471a6] text-[12px] font-semibold text-white">
      {children}
    </span>
  );
}

export function EcranEleve() {
  return (
    <Ecran titre="Mes notes" sousTitre="Semestre 1, M1 Réseaux">
      <Lignes
        lignes={[
          { libelle: "Réseaux avancés", sous: "Partiel, coef. 3", valeur: <b className="text-slate-900">15,5</b> },
          { libelle: "Sécurité des systèmes", sous: "TP noté, coef. 2", valeur: <b className="text-slate-900">13</b> },
          { libelle: "Projet infrastructure", sous: "Soutenance, coef. 4", valeur: <Etat ton="attente">À venir</Etat> },
        ]}
      />
      <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-3">
        <span className="text-[12px] text-[#5c6b80]">Moyenne générale</span>
        <span className="font-heading text-[20px] leading-none font-bold text-[#0f1a2e] tabular-nums">
          14,6
        </span>
      </div>
    </Ecran>
  );
}

export function EcranProfesseur() {
  return (
    <Ecran titre="Session d'appel" sousTitre="M1 Réseaux, salle B204, expire à 09:15">
      <div className="flex items-baseline justify-between">
        <span className="font-heading text-[26px] leading-none font-bold text-[#0f1a2e] tabular-nums">
          24<span className="text-[15px] text-slate-500">/27</span>
        </span>
        <Etat ton="ok">Présents</Etat>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full w-[89%] rounded-full bg-[#0471a6]" />
      </div>
      <div className="mt-4">
        <Lignes
          lignes={[
            { libelle: "Camille Rousseau", valeur: <Etat ton="ok">09:02</Etat> },
            { libelle: "Yanis Benali", valeur: <Etat ton="ok">09:03</Etat> },
            { libelle: "Léa Fontaine", valeur: <Etat ton="attente">Retard 09:11</Etat> },
          ]}
        />
      </div>
      <Bouton>Clôturer la session</Bouton>
    </Ecran>
  );
}

export function EcranCoordinateur() {
  return (
    <Ecran titre="Notes & moyennes" sousTitre="M1 Réseaux, 27 élèves">
      <Chiffres valeurs={[["Moyenne promo", "13,2"], ["Sous 10", "3"], ["Notes saisies", "94 %"]]} />
      <div className="mt-4">
        <Lignes
          lignes={[
            { libelle: "Camille Rousseau", sous: "Alternante", valeur: <b className="text-slate-900">15,8</b> },
            { libelle: "Yanis Benali", sous: "Temps plein", valeur: <b className="text-slate-900">12,4</b> },
            { libelle: "Léa Fontaine", sous: "Temps plein", valeur: <Etat ton="alerte">9,1</Etat> },
          ]}
        />
      </div>
    </Ecran>
  );
}

export function EcranStaff() {
  return (
    <Ecran titre="Support" sousTitre="Tickets de l'établissement">
      <Chiffres valeurs={[["Ouverts", "6"], ["En cours", "4"], ["Résolus", "128"]]} />
      <div className="mt-4">
        <Lignes
          lignes={[
            { libelle: "Certificat de scolarité", sous: "Camille Rousseau, il y a 2 h", valeur: <Etat ton="attente">Ouvert</Etat> },
            { libelle: "Accès Wi-Fi bâtiment C", sous: "Délégué M1, hier", valeur: <Etat ton="neutre">En cours</Etat> },
            { libelle: "Convention de stage", sous: "Yanis Benali, hier", valeur: <Etat ton="ok">Résolu</Etat> },
          ]}
        />
      </div>
    </Ecran>
  );
}

export function EcranAdmin() {
  return (
    <Ecran titre="Administration" sousTitre="Comptes, droits et planning">
      <Chiffres valeurs={[["Élèves", "412"], ["Professeurs", "38"], ["Entreprises", "61"]]} />
      <div className="mt-4">
        <Lignes
          lignes={[
            { libelle: "Import CSV étudiants", sous: "Rentrée 2026", valeur: <Etat ton="ok">Terminé</Etat> },
            { libelle: "Disponibilités professeurs", sous: "36 sur 38 renseignées", valeur: <Etat ton="attente">En cours</Etat> },
            { libelle: "Moteur de planning", sous: "Semaine 38", valeur: <Etat ton="neutre">Prêt</Etat> },
          ]}
        />
      </div>
      <Bouton>Générer le planning</Bouton>
    </Ecran>
  );
}

export function EcranEntreprise() {
  return (
    <Ecran titre="Livret d'apprentissage" sousTitre="Camille Rousseau, alternante M1">
      <Lignes
        lignes={[
          { libelle: "Rapport de période 3", sous: "Déposé il y a 2 jours", valeur: <Etat ton="attente">Soumis</Etat> },
          { libelle: "Auto-évaluation", sous: "Déposée le 12 mars", valeur: <Etat ton="ok">Validé</Etat> },
          { libelle: "Rapport de période 2", sous: "Déposé le 20 janvier", valeur: <Etat ton="ok">Validé</Etat> },
        ]}
      />
      <Bouton>Valider le rendu</Bouton>
    </Ecran>
  );
}

export function EcranParent() {
  return (
    <Ecran titre="Mon enfant" sousTitre="Yanis Benali, M1 Réseaux">
      <Chiffres valeurs={[["Moyenne", "12,4"], ["Absences", "0"], ["Retards", "1"]]} />
      <div className="mt-4">
        <Lignes
          lignes={[
            { libelle: "Message de l'école", sous: "Réunion parents le 24 mars", valeur: <Etat ton="attente">Nouveau</Etat> },
            { libelle: "Prochain partiel", sous: "Sécurité des systèmes", valeur: <span className="text-slate-500">18 mars</span> },
          ]}
        />
      </div>
    </Ecran>
  );
}
