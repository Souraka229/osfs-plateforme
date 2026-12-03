import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import PageHead, { Block, Pending } from "@/components/PageHead";

export default async function Page({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const roles = fr
    ? [
        ["Responsable de la communauté", "Contenus, actualités et informations de la communauté"],
        ["Responsable de l'école", "Informations et contenus scolaires de son périmètre"],
        ["Responsable de la cantine", "Menus, réservations, calendrier et informations"],
        ["Responsable du Marathon", "Éditions, inscriptions, informations et sponsors"],
        ["Administrateur général", "Comptes et supervision de toute la plateforme"],
      ]
    : [
        ["Community manager", "Community content, news and information"],
        ["School manager", "School information and content within their scope"],
        ["Canteen manager", "Menus, bookings, calendar and information"],
        ["Marathon manager", "Editions, registrations, information and sponsors"],
        ["General administrator", "Accounts and oversight of the whole platform"],
      ];
  return (
    <>
      <PageHead eyebrow={fr ? "Espace réservé" : "Restricted area"} title="Administration" />
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <Block title={fr ? "Rôles prévus" : "Planned roles"}>
          <ul className="divide-y divide-trait border border-trait rounded-lg">
            {roles.map(([r, d]) => (
              <li key={r} className="px-4 py-3">
                <strong>{r}</strong>
                <span className="block text-sm text-gris">{d}</span>
              </li>
            ))}
          </ul>
          <Pending>
            {fr
              ? "L'espace d'administration commun n'est pas encore développé. Chaque responsable n'accédera qu'aux fonctions de son périmètre ; les personnes et les droits précis (consulter, créer, modifier, exporter, supprimer, valider) restent à définir."
              : "The shared administration area is not built yet. Each manager will only access functions within their scope; the people and precise rights (view, create, edit, export, delete, validate) are still to be defined."}
          </Pending>
        </Block>
      </div>
    </>
  );
}
