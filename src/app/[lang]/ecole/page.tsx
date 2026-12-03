import Link from "next/link";
import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import PageHead, { Block, Pending } from "@/components/PageHead";
import CartesInteractives, { type Carte } from "@/components/CartesInteractives";

export default async function Page({ params }: PageProps<"/[lang]/ecole">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = entityColor.ecole;
  const aFournir = fr ? "Contenu à fournir par l'établissement concerné." : "Content to be supplied by the school concerned.";

  const etablissements: Carte[] = [
    {
      id: "complexe",
      titre: fr ? "Complexe scolaire Saint François de Sales" : "Saint François de Sales school complex",
      couleur: c,
      resume: fr ? "Pastorale scolaire et accompagnement des enfants et adolescents, à Parakou." : "School pastoral care and support for children and teenagers, in Parakou.",
      details: fr
        ? [
            "Situé à Parakou, au Bénin, et animé par les Oblats de Saint François de Sales.",
            "La pastorale scolaire applique la spiritualité salésienne et un soutien éducatif aux enfants et aux adolescents.",
            "Un projet « école et collège » est indiqué en cours sur le site de la province.",
            "Projet d'équipement d'une salle informatique au profit des élèves.",
            "Classes, effectifs, conditions d'admission et frais : à fournir par l'établissement.",
          ]
        : [
            "Located in Parakou, Benin, and run by the Oblates of St Francis de Sales.",
            "School pastoral care applies Salesian spirituality and educational support to children and teenagers.",
            "A “school and college” project is listed as in progress on the province website.",
            "Project to equip a computer room for the pupils.",
            "Classes, enrolment, admission requirements and fees: to be supplied by the school.",
          ],
      cta: { label: fr ? "Nous écrire" : "Write to us", href: `/${lang}/contact` },
    },
    {
      id: "salesianum",
      titre: "Salésianum de Baka",
      couleur: "#1f7a8c",
      badge: fr ? "À venir" : "Coming soon",
      resume: fr ? "Centre de formation de jeunes et foyer d'étudiants, à Baka (Parakou)." : "Youth formation centre and student residence, in Baka (Parakou).",
      details: fr
        ? [
            "Projet d'un foyer d'étudiants pour améliorer les conditions de vie et d'études d'environ 150 jeunes, avec une ouverture visée en septembre 2024 dans le document de projet.",
            "Destiné notamment à des étudiants de milieux sociaux défavorisés, avec espaces d'étude, de culture et de loisirs.",
            "Terrain d'environ 5 hectares avec titre foncier, fourni par les OSFS.",
            "Autres projets annoncés : foyer d'étudiantes et gymnase multisport à Baka.",
            "L'état d'avancement actuel des travaux n'est pas confirmé.",
          ]
        : [
            "Plan for a student residence to improve living and study conditions for about 150 young people, with an opening targeted for September 2024 in the project document.",
            "Intended in particular for students from disadvantaged backgrounds, with study, culture and leisure spaces.",
            "About 5 hectares of land with a land title, provided by the OSFS.",
            "Other announced projects: a female students' residence and a multisport gym at Baka.",
            "The current progress of the works is not confirmed.",
          ],
    },
    {
      id: "lycee",
      titre: fr ? "Lycée technique et professionnel SFS" : "SFS technical and vocational high school",
      couleur: "#6a4c93",
      badge: fr ? "À venir" : "Coming soon",
      resume: fr ? "Futur lycée technique et professionnel." : "Future technical and vocational high school.",
      details: fr
        ? ["Aucune information publique trouvée pour le moment.", "Filières, conditions d'admission, frais et calendrier : à fournir par l'institution."]
        : ["No public information found yet.", "Programmes, admission requirements, fees and calendar: to be supplied by the institution."],
    },
  ];

  const labels = fr
    ? [["Présentation", "Présentation de chaque établissement."], ["Filières et formations", "Les filières et formations proposées."], ["Admission", "Conditions d'admission et démarches."], ["Frais", "Frais de scolarité et informations pratiques."], ["Calendriers", "Calendriers scolaires et coordonnées officielles."], ["Projets", "Projets de l'école et liens avec les autres entités."]]
    : [["Presentation", "Presentation of each school."], ["Programmes", "Programmes and training offered."], ["Admission", "Admission requirements and steps."], ["Fees", "Tuition fees and practical information."], ["Calendars", "School calendars and official contacts."], ["Projects", "School projects and links with other entities."]];
  const infos: Carte[] = labels.map(([t, d], i) => ({ id: `info-${i}`, titre: t, couleur: c, resume: d, details: [aFournir] }));

  return (
    <>
      <PageHead
        color={c}
        eyebrow={fr ? "Enseignement" : "Education"}
        photoName="ecole"
        title={fr ? "Établissements scolaires" : "Schools"}
        intro={fr ? "Les OSFS sont présents à Parakou depuis 1987 dans l'éducation des jeunes." : "The OSFS have been present in Parakou since 1987 in youth education."}
      />
      <div className="mx-auto max-w-6xl px-4 pb-20">
        <Block title={fr ? "Nos établissements" : "Our schools"}>
          <p className="text-sm text-gris">{fr ? "Cliquez sur une carte pour voir le détail." : "Click a card to see the details."}</p>
          <CartesInteractives cartes={etablissements} fermer={fr ? "Fermer" : "Close"} />
          <p className="text-xs text-gris">
            {fr ? "Sources : oblates.org, desaleswa.org et un document de projet des OSFS. À faire valider." : "Sources: oblates.org, desaleswa.org and an OSFS project document. To be validated."}
          </p>
        </Block>
        <Block title={fr ? "Informations pratiques à venir" : "Practical information to come"}>
          <CartesInteractives cartes={infos} colonnes="grid-cols-2 md:grid-cols-3" fermer={fr ? "Fermer" : "Close"} />
        </Block>
        <Block title={fr ? "Soutenir l'école" : "Support the school"}>
          <p>
            <Link href={`/${lang}/dons`} className="font-semibold text-bordeaux underline underline-offset-4">
              {fr ? "Faire un don au profit de l'école" : "Donate to the school"}
            </Link>
          </p>
        </Block>
        <Block title={fr ? "Services scolaires à l'étude" : "School services under study"}>
          <Pending>
            {fr
              ? "Espace parents / élèves, notes et bulletins, suivi des absences, paiement de la scolarité, espace enseignants : non inclus automatiquement dans la première version."
              : "Parent / student area, grades and report cards, absence tracking, tuition payment, teacher area: not automatically included in the first version."}
          </Pending>
        </Block>
      </div>
    </>
  );
}
