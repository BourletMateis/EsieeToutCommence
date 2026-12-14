/**
 * Les sept profils du produit: resume court pour les onglets de l'accueil,
 * liste complete des fonctionnalites pour la page dediee.
 *
 * L'identifiant sert d'ancre sur `/presentation/profils` et de cle vers
 * l'ecran correspondant dans `EcransProduit`.
 */
export type Profil = {
  id: string;
  nom: string;
  /** Une phrase, affichee sous l'onglet de la page d'accueil. */
  resume: string;
  /** Phrase plus longue, en tete de section sur la page dediee. */
  resumeLong: string;
  modules: string;
  legende: string;
  fonctions: { titre: string; texte: string }[];
  exclus: string[];
  /** Presence dans les onglets de la page d'accueil. */
  surAccueil: boolean;
};

export const PROFILS: Profil[] = [
  {
    id: "eleve",
    nom: "Élève",
    resume:
      "Consulte ses notes et son planning, pointe sa présence par QR code et dépose ses rendus.",
    resumeLong:
      "Consulte sa scolarité, pointe sa présence et dépose ses rendus d'alternance.",
    modules:
      "Pédagogie, Émargement, Planning, Projets, Documents, Support",
    legende: "Tableau de bord élève, notes et planning de la semaine.",
    surAccueil: true,
    fonctions: [
      {
        titre: "Notes et moyennes",
        texte:
          "Notes par matière avec coefficients, moyenne générale, relevé du semestre téléchargeable.",
      },
      {
        titre: "Planning personnel",
        texte:
          "Cours de la semaine avec horaires, salles et professeurs, périodes en entreprise incluses.",
      },
      {
        titre: "Pointage par QR code",
        texte:
          "Scan du QR code affiché en salle, sans application à installer. Un seul pointage par appareil.",
      },
      {
        titre: "Absences et retards",
        texte:
          "Historique de ses absences avec leur motif et leur état de justification.",
      },
      {
        titre: "Rendus d'alternance",
        texte:
          "Dépôt des rapports de mission et fiches d’activité, suivi de la validation par le tuteur.",
      },
      {
        titre: "Documents et support",
        texte:
          "Règlement, conventions et attestations, ouverture d’un ticket au secrétariat.",
      },
    ],
    exclus: [
      "Notes des autres élèves",
      "Comptes et droits",
      "Génération du planning",
    ],
  },
  {
    id: "professeur",
    nom: "Professeur",
    resume:
      "Ouvre une session d'appel, saisit les notes et déclare ses disponibilités.",
    resumeLong:
      "Ouvre les sessions d'appel, saisit les notes et déclare ses disponibilités.",
    modules: "Pédagogie, Émargement, Planning, Projets, Communication",
    legende: "Session d'appel ouverte, QR code et pointages reçus en direct.",
    surAccueil: true,
    fonctions: [
      {
        titre: "Session d'appel",
        texte:
          "Ouverture en un geste, QR code affiché en salle, expiration automatique à la fin du créneau.",
      },
      {
        titre: "Suivi des pointages",
        texte:
          "Pointages reçus en direct, absents déduits de la liste de classe à la fermeture.",
      },
      {
        titre: "Saisie des notes",
        texte:
          "Notes et coefficients par évaluation, brouillon avant publication à la promotion.",
      },
      {
        titre: "Disponibilités",
        texte:
          "Déclaration des créneaux disponibles et indisponibles, reprise par le moteur de planning.",
      },
      {
        titre: "Projets et rendus",
        texte:
          "Composition des groupes, dépôt des consignes, correction des rendus déposés.",
      },
      {
        titre: "Messages",
        texte:
          "Échanges avec sa promotion, un élève ou le secrétariat, sans passer par la messagerie personnelle.",
      },
    ],
    exclus: [
      "Cours des autres professeurs",
      "Comptes et droits",
      "Espace parent",
    ],
  },
  {
    id: "responsable",
    nom: "Responsable pédagogique",
    resume:
      "Suit les moyennes d'une promotion, compose les classes et les cours.",
    resumeLong:
      "Suit le niveau d'une promotion et compose les classes et les cours.",
    modules: "Pédagogie, Planning, Projets, Comptes et classes",
    legende: "Suivi de promotion, moyennes par matière et élèves signalés.",
    surAccueil: true,
    fonctions: [
      {
        titre: "Moyennes de promotion",
        texte:
          "Moyenne générale et par matière, évolution sur le semestre, élèves sous 10 signalés.",
      },
      {
        titre: "Composition des classes",
        texte:
          "Répartition des élèves en classes et groupes de TD, transfert entre groupes.",
      },
      {
        titre: "Cours et affectations",
        texte:
          "Création des cours, volumes horaires et affectation d'un professeur.",
      },
      {
        titre: "Conseils de classe",
        texte:
          "Vue consolidée par élève avec notes, absences et appréciations pour le jury.",
      },
      {
        titre: "Exports",
        texte:
          "Relevés et états d'assiduité exportables par promotion pour un audit ou un financeur.",
      },
    ],
    exclus: [
      "Création des comptes",
      "Tickets de support",
      "Rendus des tuteurs",
    ],
  },
  {
    id: "secretariat",
    nom: "Secrétariat",
    resume: "Traite les demandes, publie les documents et les actualités.",
    resumeLong: "Traite les demandes, publie les documents et les actualités.",
    modules:
      "Support, Documents, Actualités, Communication, Comptes et classes",
    legende: "File de tickets avec statut, auteur et délai de réponse.",
    surAccueil: false,
    fonctions: [
      {
        titre: "Tickets de support",
        texte:
          "File des demandes des élèves, familles et tuteurs, avec statut et délai de réponse.",
      },
      {
        titre: "Justification des absences",
        texte:
          "Réception des justificatifs et mise à jour de l’état des absences.",
      },
      {
        titre: "Documents",
        texte:
          "Publication des règlements, conventions et attestations, à une promotion ou à toute l’école.",
      },
      {
        titre: "Actualités",
        texte: "Annonces datées, visibles par les rôles choisis.",
      },
      {
        titre: "Inscriptions",
        texte:
          "Saisie des nouveaux élèves et rattachement à une promotion et à une famille.",
      },
    ],
    exclus: [
      "Saisie des notes",
      "Droits des comptes",
      "Génération du planning",
    ],
  },
  {
    id: "direction",
    nom: "Direction",
    resume: "Crée les comptes et les droits, génère le planning de l'année.",
    resumeLong:
      "Crée les comptes et les droits, génère le planning de l'année.",
    modules:
      "Comptes et classes, Accès et sessions, Planning, tous les modules en lecture",
    legende: "Droits par module et par portée pour un compte professeur.",
    surAccueil: true,
    fonctions: [
      {
        titre: "Comptes",
        texte:
          "Création, suspension et suppression des comptes, rattachement à un rôle et à une promotion.",
      },
      {
        titre: "Droits compte par compte",
        texte:
          "Ouverture ou fermeture d’un module et de sa portée pour un compte précis, effet immédiat.",
      },
      {
        titre: "Génération du planning",
        texte:
          "Créneaux placés à partir des disponibilités déclarées, de l'alternance et des fermetures.",
      },
      {
        titre: "Résolution des conflits",
        texte:
          "Chaque conflit est signalé avec son motif et un créneau de remplacement à appliquer.",
      },
      {
        titre: "Sessions et traçabilité",
        texte:
          "Sessions actives, historique des connexions, journal des modifications de droits.",
      },
      {
        titre: "Exports et audit",
        texte:
          "États d'assiduité, de notes et d'accès exportables pour un financeur ou un contrôle.",
      },
    ],
    exclus: ["Rien, sauf ce qui est explicitement fermé sur son compte"],
  },
  {
    id: "tuteur",
    nom: "Tuteur professionnel",
    resume: "Valide les rendus de son apprenti et échange avec l'école.",
    resumeLong: "Valide les rendus de son apprenti et échange avec l'école.",
    modules: "Carrière et alternance, Communication, Documents",
    legende: "Rendus de l'apprenti, avec état de validation.",
    surAccueil: true,
    fonctions: [
      {
        titre: "Rendus à valider",
        texte:
          "Rapports et fiches déposés par son apprenti, validation ou demande de correction motivée.",
      },
      {
        titre: "Périodes en entreprise",
        texte:
          "Calendrier de l'alternance, semaines en entreprise et semaines à l'école.",
      },
      {
        titre: "Échanges avec l’école",
        texte:
          "Messages avec le responsable pédagogique et le secrétariat sur le suivi de l’apprenti.",
      },
      {
        titre: "Documents contractuels",
        texte:
          "Convention et avenants accessibles en lecture et en téléchargement.",
      },
    ],
    exclus: ["Notes scolaires", "Autres apprentis", "Planning de l’école"],
  },
  {
    id: "parent",
    nom: "Parent d'élève",
    resume: "Accède en lecture aux notes et aux absences de son enfant.",
    resumeLong: "Accès en lecture aux notes et aux absences de son enfant.",
    modules: "Espace parent, Documents, Support",
    legende: "Suivi de l'élève, moyenne et absences du semestre.",
    surAccueil: true,
    fonctions: [
      {
        titre: "Notes de son enfant",
        texte:
          "Notes par matière et moyenne générale, telles que publiées par les professeurs.",
      },
      {
        titre: "Absences et retards",
        texte:
          "Absences du semestre avec leur motif et leur état de justification.",
      },
      {
        titre: "Documents",
        texte: "Règlement, conventions et attestations concernant son enfant.",
      },
      {
        titre: "Contact avec le secrétariat",
        texte:
          "Ouverture d’un ticket pour justifier une absence ou demander un document.",
      },
    ],
    exclus: [
      "Données des autres élèves",
      "Saisie ou modification de notes",
      "Planning des professeurs",
    ],
  },
];
