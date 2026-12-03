import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import PageHead, { Block, Pending } from "@/components/PageHead";
import DemandeForm, { type Field } from "@/components/DemandeForm";

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;
  const fields: Field[] = [
    { name: "nom", label: fr ? "Nom et prénom" : "Full name", required: true },
    { name: "email", label: fr ? "E-mail" : "Email", type: "email", required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
  ];
  return (
    <>
      <PageHead eyebrow={fr ? "Nous joindre" : "Get in touch"} title="Contact" />
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <Block title={fr ? "Nous écrire" : "Write to us"}>
          <DemandeForm
            type="contact"
            fields={fields}
            labels={{ send: c.send, consent: c.consent, thanks: c.thanks, error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry." }}
          />
          <Pending>
            {fr ? "Coordonnées officielles à fournir par l'institution." : "Official contact details to be supplied by the institution."}
          </Pending>
        </Block>
        <Block title={fr ? "Mentions légales et confidentialité" : "Legal notice and privacy"}>
          <Pending>
            {fr
              ? "Mentions légales, politique de confidentialité, durées de conservation et entité responsable des données : à définir et valider par l'institution."
              : "Legal notice, privacy policy, retention periods and data controller: to be defined and validated by the institution."}
          </Pending>
        </Block>
      </div>
    </>
  );
}
