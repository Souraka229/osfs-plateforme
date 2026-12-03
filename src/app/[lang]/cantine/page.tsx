import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import PageHead, { Block, Pending } from "@/components/PageHead";
import CalendrierCantine from "@/components/CalendrierCantine";
import DemandeForm, { type Field } from "@/components/DemandeForm";

export default async function Page({ params }: PageProps<"/[lang]/cantine">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;

  const cal = fr
    ? {
        months: ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],
        days: ["L","M","M","J","V","S","D"],
        free: "Disponible", school: "Jour de cours", booked: "Réservé",
        prev: "Mois précédent", next: "Mois suivant",
      }
    : {
        months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
        days: ["M","T","W","T","F","S","S"],
        free: "Available", school: "School day", booked: "Booked",
        prev: "Previous month", next: "Next month",
      };

  const fields: Field[] = fr
    ? [
        { name: "nom", label: "Nom et prénom", required: true },
        { name: "email", label: "E-mail", type: "email", required: true },
        { name: "tel", label: "Téléphone", type: "tel", required: true },
        { name: "date", label: "Date souhaitée", type: "date", required: true },
        { name: "type_evt", label: "Type de réception", type: "select", required: true, options: [
          { value: "mariage", label: "Mariage" }, { value: "fete", label: "Fête" },
          { value: "conference", label: "Conférence" }, { value: "autre", label: "Autre" } ] },
        { name: "invites", label: "Nombre d'invités", type: "number" },
        { name: "message", label: "Précisions", type: "textarea" },
      ]
    : [
        { name: "nom", label: "Full name", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "tel", label: "Phone", type: "tel", required: true },
        { name: "date", label: "Desired date", type: "date", required: true },
        { name: "type_evt", label: "Type of reception", type: "select", required: true, options: [
          { value: "mariage", label: "Wedding" }, { value: "fete", label: "Party" },
          { value: "conference", label: "Conference" }, { value: "autre", label: "Other" } ] },
        { name: "invites", label: "Number of guests", type: "number" },
        { name: "message", label: "Details", type: "textarea" },
      ];

  return (
    <>
      <PageHead
        color={entityColor.cantine}
        eyebrow={fr ? "Réceptions et restauration" : "Receptions and catering"}
        photoName="cantine"
        title="Grande Cantine / Cantine Saint-Joseph"
        intro={fr ? "Location pour réceptions et menus à destination des parents." : "Hall rental for receptions and menus for parents."}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <Block title={fr ? "Règles de disponibilité" : "Availability rules"}>
          <ul className="list-disc pl-5">
            <li>{fr ? "Les jours de cours, la cantine sert les élèves de l'école et n'est pas disponible à la location." : "On school days, the canteen serves the school's pupils and is not available for rental."}</li>
            <li>{fr ? "La location est possible les week-ends, pendant les vacances scolaires et les jours fériés." : "Rental is possible on weekends, during school holidays and on public holidays."}</li>
          </ul>
        </Block>

        <Block title={fr ? "Calendrier" : "Calendar"}>
          <CalendrierCantine l={cal} />
          <Pending>
            {fr
              ? "Dates de démonstration : le responsable de la cantine renseignera la rentrée, les vacances et les jours fériés."
              : "Demonstration dates: the canteen manager will enter the start of term, holidays and public holidays."}
          </Pending>
        </Block>

        <Block title={fr ? "Espaces et tarifs" : "Spaces and rates"}>
          <Pending>
            {fr
              ? "Espaces, tarifs (simple proposition), conditions et règles de location à fournir par l'institution."
              : "Spaces, rates (a proposal only), rental conditions and rules to be supplied by the institution."}
          </Pending>
        </Block>

        <Block title={fr ? "Demande de réservation" : "Reservation request"}>
          <DemandeForm
            type="cantine"
            fields={fields}
            labels={{ send: c.send, consent: c.consent, thanks: c.thanks, error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry." }}
          />
          <Pending>
            {c.notConnected} {fr ? "Acompte ou paiement intégral : à confirmer." : "Deposit or full payment: to be confirmed."}
          </Pending>
        </Block>

        <Block title={fr ? "Menus de la semaine" : "Weekly menus"}>
          <p>{fr ? "Pendant l'année scolaire, les menus sont saisis manuellement par le responsable de la cantine." : "During the school year, menus are entered manually by the canteen manager."}</p>
        </Block>

        <Block title={fr ? "Tickets-repas" : "Meal tickets"}>
          <Pending>
            {fr
              ? "Proposition à l'étude : vente de tickets-repas pour les élèves inscrits, avec contrôle éventuel par QR code. Inclusion dans la première version à confirmer."
              : "Proposal under study: meal tickets for enrolled pupils, with optional QR code checking. Inclusion in the first version to be confirmed."}
          </Pending>
        </Block>
      </div>
    </>
  );
}
