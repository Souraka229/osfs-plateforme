import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { rubriques } from "@/lib/congregation";
import PageHead, { Block, Pending } from "@/components/PageHead";

export default async function Page({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";

  return (
    <>
      <PageHead
        eyebrow="OSFS"
        photoName="congregation"
        title={fr ? "Congrégation des Oblats de Saint François de Sales" : "Congregation of the Oblates of St Francis de Sales"}
        intro={fr ? "Identité, spiritualité, missions et activités des OSFS." : "Identity, spirituality, missions and activities of the OSFS."}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mt-10 grid gap-px bg-trait border border-trait rounded-md overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {rubriques.map((r) => (
            <Link
              key={r.slug}
              href={`/${lang}/congregation/${r.slug}`}
              className="group bg-white p-6 hover:bg-creme transition-colors"
            >
              <h2 className="text-xl text-bordeaux group-hover:underline underline-offset-4 decoration-or decoration-2">
                {r.titre[lang]}
              </h2>
              <p className="mt-2 text-sm text-gris">{r.resume[lang]}</p>
            </Link>
          ))}
        </div>

        <Block title={fr ? "Liens" : "Links"}>
          <p>
            {fr
              ? "Lien vers le site international des OSFS et, lorsque cela est pertinent, vers les autres entités de la congrégation."
              : "Link to the international OSFS website and, where relevant, to the other entities of the congregation."}
          </p>
        </Block>
        <Block title={fr ? "Soutenir les œuvres" : "Support the works"}>
          <p>
            <Link href={`/${lang}/dons`} className="font-semibold text-bordeaux underline underline-offset-4">
              {fr ? "Faire un don au profit de la Congrégation" : "Donate to the Congregation"}
            </Link>
          </p>
        </Block>
        <Block title={fr ? "Page d'identification des membres" : "Member identification page"}>
          <Pending>
            {fr
              ? "À confirmer : fiche publique par oblat, espace personnel avec authentification, ou les deux, en lien avec le célébret. La création d'un compte pour chaque oblat n'est pas une décision acquise."
              : "To be confirmed: public profile per oblate, personal space with login, or both, linked to the celebret. Creating an account for every oblate is not a settled decision."}
          </Pending>
        </Block>
      </div>
    </>
  );
}
