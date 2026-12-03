import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import PageHead, { Block, Pending } from "@/components/PageHead";
import Tuile from "@/components/Tuile";
import { entityColor } from "@/lib/i18n";
import DemandeForm, { type Field } from "@/components/DemandeForm";

export default async function Page({ params }: PageProps<"/[lang]/dons">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;

  const fields: Field[] = fr
    ? [
        { name: "destination", label: "Destination du don", type: "select", required: true, options: [
          { value: "congregation", label: "Communauté (Congrégation)" },
          { value: "ecole", label: "École" },
          { value: "cantine", label: "Cantine" } ] },
        { name: "montant", label: "Montant", type: "number", required: true },
        { name: "devise", label: "Devise", type: "select", required: true, options: [{ value: "XOF", label: "FCFA" }, { value: "EUR", label: "Euro" }] },
        { name: "nom", label: "Nom et prénom", required: true },
        { name: "email", label: "E-mail", type: "email", required: true },
      ]
    : [
        { name: "destination", label: "Donation destination", type: "select", required: true, options: [
          { value: "congregation", label: "Community (Congregation)" },
          { value: "ecole", label: "School" },
          { value: "cantine", label: "Canteen" } ] },
        { name: "montant", label: "Amount", type: "number", required: true },
        { name: "devise", label: "Currency", type: "select", required: true, options: [{ value: "XOF", label: "FCFA" }, { value: "EUR", label: "Euro" }] },
        { name: "nom", label: "Full name", required: true },
        { name: "email", label: "Email", type: "email", required: true },
      ];

  return (
    <>
      <PageHead
        eyebrow={fr ? "Soutenir" : "Support"}
        photoName="dons"
        title={fr ? "Faire un don" : "Donate"}
        intro={fr ? "Soutenir les œuvres de la Congrégation, l'école ou la cantine." : "Support the works of the Congregation, the school or the canteen."}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <Tuile title={fr ? "Communauté" : "Community"} color={entityColor.congregation} name="don-congregation" small />
          <Tuile title={fr ? "École" : "School"} color={entityColor.ecole} name="don-ecole" small />
          <Tuile title={fr ? "Cantine" : "Canteen"} color={entityColor.cantine} name="don-cantine" small />
        </div>
        <Block title={fr ? "Votre don" : "Your donation"}>
          <DemandeForm
            type="don"
            fields={fields}
            labels={{ send: c.send, consent: c.consent, thanks: c.thanks, error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry." }}
          />
          <Pending>
            {c.notConnected}{" "}
            {fr
              ? "Bénéficiaire institutionnel : la Congrégation des Oblats de Saint François de Sales. À confirmer : montants proposés, don régulier, don anonyme, reçu, affectation, éligibilité du Marathon."
              : "Institutional beneficiary: the Congregation of the Oblates of St Francis de Sales. To be confirmed: suggested amounts, recurring gift, anonymous gift, receipt, allocation, Marathon eligibility."}
          </Pending>
        </Block>
        <Block title={fr ? "Moyens de paiement à l'étude" : "Payment methods under study"}>
          <p>
            {fr
              ? "Carte bancaire depuis la France et depuis le Bénin, MTN MoMo, Moov Money, Celtis, Visa et Mastercard, via un prestataire (FedaPay, KKiaPay, CinetPay, Stripe ou autre). La plateforme ne conserve aucune donnée complète de carte bancaire."
              : "Bank card from France and Benin, MTN MoMo, Moov Money, Celtis, Visa and Mastercard, through a provider (FedaPay, KKiaPay, CinetPay, Stripe or other). The platform stores no full card data."}
          </p>
        </Block>
      </div>
    </>
  );
}
