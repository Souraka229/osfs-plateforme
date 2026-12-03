import type { Locale } from "./i18n";

type Texte = Record<Locale, string>;

export type Rubrique = {
  slug: string;
  titre: Texte;
  resume: Texte;
  attendu: Texte;
};

// Rubriques de l'espace Congrégation, d'après le cahier des charges (section 5.1).
// Les textes définitifs seront fournis par l'institution et repris tels quels.
export const rubriques: Rubrique[] = [
  {
    slug: "histoire",
    titre: { fr: "Fondation et histoire", en: "Foundation and history" },
    resume: { fr: "La fondation et l'histoire de la communauté.", en: "The foundation and history of the community." },
    attendu: { fr: "Texte de fondation et repères historiques validés par la Congrégation.", en: "Foundation text and historical milestones validated by the Congregation." },
  },
  {
    slug: "charisme",
    titre: { fr: "Charisme et spiritualité", en: "Charism and spirituality" },
    resume: { fr: "Le charisme et la spiritualité salésienne.", en: "The charism and Salesian spirituality." },
    attendu: { fr: "Présentation du charisme et de la spiritualité salésienne.", en: "Presentation of the charism and Salesian spirituality." },
  },
  {
    slug: "leadership",
    titre: { fr: "Leadership", en: "Leadership" },
    resume: { fr: "Les responsables de la Congrégation.", en: "The leaders of the Congregation." },
    attendu: { fr: "Noms, fonctions et photographies officielles des responsables.", en: "Names, roles and official photographs of the leaders." },
  },
  {
    slug: "missions",
    titre: { fr: "Communautés et missions", en: "Communities and missions" },
    resume: { fr: "Nos communautés et nos missions, avec leur géolocalisation.", en: "Our communities and missions, with their geolocation." },
    attendu: { fr: "Liste des communautés et missions, avec adresse ou coordonnées GPS pour les placer sur la carte.", en: "List of communities and missions, with address or GPS coordinates to place them on the map." },
  },
  {
    slug: "oeuvres",
    titre: { fr: "Nos œuvres", en: "Our works" },
    resume: { fr: "La présentation des œuvres.", en: "The presentation of the works." },
    attendu: { fr: "Description de chaque œuvre (école, cantine, Marathon et autres).", en: "Description of each work (school, canteen, Marathon and others)." },
  },
  {
    slug: "actualites",
    titre: { fr: "Actualités et événements", en: "News and events" },
    resume: { fr: "Les actualités et l'agenda de la Congrégation.", en: "News and agenda of the Congregation." },
    attendu: { fr: "Publiés par le responsable de la communauté depuis l'espace d'administration.", en: "Published by the community manager from the administration area." },
  },
  {
    slug: "coordonnees",
    titre: { fr: "Coordonnées", en: "Contact details" },
    resume: { fr: "Adresses, téléphones et e-mails officiels.", en: "Official addresses, phone numbers and emails." },
    attendu: { fr: "Coordonnées officielles à fournir par l'institution.", en: "Official contact details to be supplied by the institution." },
  },
  {
    slug: "photos",
    titre: { fr: "Photographies", en: "Photographs" },
    resume: { fr: "La galerie photographique.", en: "The photo gallery." },
    attendu: { fr: "Photographies fournies par l'institution.", en: "Photographs supplied by the institution." },
  },
];
