import type { Locale } from "./i18n";

// Textes de départ reformulés à partir de sources publiques (desaleswa.org, oblates.org,
// Wikipédia). À faire valider par la Congrégation avant mise en ligne.
export type Contenu = {
  paragraphes: Record<Locale, string[]>;
  source: string;
};

export const contenus: Record<string, Contenu> = {
  histoire: {
    paragraphes: {
      fr: [
        "Les Oblats de Saint François de Sales sont nés à Troyes, en France, de la rencontre entre la Mère Marie de Sales Chappuis, religieuse de la Visitation, et l'abbé Louis Brisson, prêtre du diocèse de Troyes, né en 1817 à Plancy et ordonné prêtre le 19 décembre 1840.",
        "L'abbé Brisson, aumônier de la Visitation, fonde d'abord la congrégation des Oblates avec Léonie Aviat et Lucie Canuet, au service des jeunes ouvrières. Les premiers vœux sont prononcés le 11 octobre 1871. La congrégation des Oblats naît ensuite pour les accompagner : le premier noviciat s'ouvre le 12 octobre 1873 au collège Saint-Bernard, avec six novices.",
        "Le Bref laudatif du 24 décembre 1875 place la congrégation sous la juridiction directe du Souverain Pontife. Les premiers vœux des Oblats sont prononcés le 27 août 1876. Louis Brisson en est le premier supérieur.",
        "Les lois françaises de 1904 obligent les Oblats à fermer leurs œuvres en France. Ils se dispersent alors en Europe, puis la congrégation s'étend à l'Afrique, aux Amériques et à l'Asie. Aujourd'hui, la Province France-Afrique de l'Ouest compte une entité au Bénin, autour de Parakou.",
      ],
      en: [
        "The Oblates of St Francis de Sales were born in Troyes, France, from the meeting of Mother Marie de Sales Chappuis, a Visitation nun, and Father Louis Brisson, a priest of the diocese of Troyes, born in 1817 in Plancy and ordained on 19 December 1840.",
        "As chaplain of the Visitation, Father Brisson first founded the Oblate Sisters with Léonie Aviat and Lucie Canuet, to serve young working women. The first vows were made on 11 October 1871. The Oblate Fathers followed to accompany them: the first novitiate opened on 12 October 1873 at the Collège Saint-Bernard, with six novices.",
        "The Brief of praise of 24 December 1875 placed the congregation directly under the Sovereign Pontiff. The first vows of the Oblates were made on 27 August 1876. Louis Brisson was the first superior.",
        "French laws of 1904 forced the Oblates to close their works in France. They scattered across Europe, then the congregation spread to Africa, the Americas and Asia. Today the France-West Africa Province has an entity in Benin, around Parakou.",
      ],
    },
    source: "desaleswa.org/services/historique, fr.wikipedia.org (Oblats de Saint François de Sales)",
  },
  charisme: {
    paragraphes: {
      fr: [
        "Le charisme des OSFS est de vivre et de transmettre l'esprit de saint François de Sales : imiter le Christ comme ce saint l'a reçu, vécu et enseigné dans l'Évangile.",
        "La congrégation est de spiritualité salésienne. Elle se consacre à l'enseignement, au ministère paroissial et à l'apostolat missionnaire. Sa devise est « Vive + Jésus » et son blason porte la phrase latine « Tenui nec dimittam ».",
      ],
      en: [
        "The charism of the OSFS is to live and pass on the spirit of Saint Francis de Sales: imitating Christ as the saint received, lived and taught him in the Gospel.",
        "The congregation follows Salesian spirituality. It is devoted to teaching, parish ministry and missionary work. Its motto is “Vive + Jésus” and its coat of arms bears the Latin phrase “Tenui nec dimittam”.",
      ],
    },
    source: "desaleswa.org/services/charisme, fr.wikipedia.org",
  },
  leadership: {
    paragraphes: {
      fr: [
        "Supérieur provincial : le Père Symphorien Noudéhou Gbaguidi, nommé le 24 mai 2022 par le Révérend Père Barry Strong, Supérieur général.",
        "Conseillers provinciaux, choisis lors du chapitre provincial du 24 au 28 juillet 2022 : Père Thierry Mollard, Père Bruno Lecoin, Père Oscar Tawema et Père Luc Amétodou, assistant provincial.",
      ],
      en: [
        "Provincial superior: Father Symphorien Noudéhou Gbaguidi, appointed on 24 May 2022 by Reverend Father Barry Strong, Superior General.",
        "Provincial councillors, chosen at the provincial chapter of 24 to 28 July 2022: Father Thierry Mollard, Father Bruno Lecoin, Father Oscar Tawema and Father Luc Amétodou, provincial assistant.",
      ],
    },
    source: "desaleswa.org (page Leadership, 2022). À vérifier : la composition a pu changer depuis.",
  },
  missions: {
    paragraphes: {
      fr: [
        "Au Bénin, les Oblats sont présents à Parakou et à Djougou (Alfa-Kpara). Le noviciat des Oblats se trouve à Parakou, où trois frères ont fait leur première profession religieuse le 9 août 2024.",
        "Domaines de mission : éducation et écoles, aumônerie universitaire, aumônerie des cadres et des personnalités politiques, pastorale paroissiale, sport, arts et santé, communications sociales.",
        "Les paroisses accompagnent environ 5 000 personnes à Parakou et 2 000 à Alfa-Kpara.",
      ],
      en: [
        "In Benin, the Oblates are present in Parakou and Djougou (Alfa-Kpara). The Oblate novitiate is in Parakou, where three brothers made their first religious profession on 9 August 2024.",
        "Areas of mission: education and schools, university chaplaincy, chaplaincy for executives and political figures, parish ministry, sport, arts and health, social communications.",
        "The parishes serve about 5,000 people in Parakou and 2,000 in Alfa-Kpara.",
      ],
    },
    source: "desaleswa.org, oblates.org/west-africa",
  },
  oeuvres: {
    paragraphes: {
      fr: [
        "Marathon salésien de Parakou : lancé en 2007, il réunit environ 1 000 coureurs de 10 à 16 nationalités et associe course, prière et réflexion. La 16e édition a eu lieu le 10 février 2024.",
        "Complexe scolaire Saint François de Sales et pastorale scolaire à Parakou. Aumônerie des étudiants de 18 à 30 ans à l'Université de Parakou. Projet du Salésianum, centre de formation de jeunes. Internat pour garçons issus de zones rurales. Formation des futurs Oblats.",
        "Projets en cours ou annoncés : espace sportif à Okédama (Parakou), foyer d'étudiantes à Baka, gymnase multisport au Salésianum de Baka, salle informatique pour le complexe scolaire.",
      ],
      en: [
        "Salesian Marathon of Parakou: started in 2007, it gathers about 1,000 runners from 10 to 16 nationalities and combines running, prayer and reflection. The 16th edition took place on 10 February 2024.",
        "Saint François de Sales school complex and school pastoral care in Parakou. Chaplaincy for students aged 18 to 30 at the University of Parakou. Salésianum project, a youth formation centre. Boarding house for boys from rural areas. Formation of future Oblates.",
        "Current or announced projects: a sports area at Okédama (Parakou), a female students' residence at Baka, a multisport gym at the Salésianum de Baka, a computer room for the school complex.",
      ],
    },
    source: "oblates.org/west-africa, desaleswa.org/nos-projets (2022)",
  },
  coordonnees: {
    paragraphes: {
      fr: [
        "OSFS, Province France-Afrique de l'Ouest, Entité Bénin",
        "BP 216, Parakou, Bénin",
        "E-mail : info@desaleswa.org",
      ],
      en: [
        "OSFS, France-West Africa Province, Benin Entity",
        "PO Box 216, Parakou, Benin",
        "Email: info@desaleswa.org",
      ],
    },
    source: "desaleswa.org/contactez-nous. Téléphone non publié : à fournir.",
  },
};
