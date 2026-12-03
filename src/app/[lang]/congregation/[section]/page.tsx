import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/lib/i18n";
import Image from "next/image";
import { rubriques } from "@/lib/congregation";
import { contenus } from "@/lib/contenus";
import PageHead, { Pending } from "@/components/PageHead";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    rubriques.map((r) => ({ lang, section: r.slug })),
  );
}

export default async function Page({
  params,
}: PageProps<"/[lang]/congregation/[section]">) {
  const { lang, section } = await params;
  if (!hasLocale(lang)) notFound();
  const r = rubriques.find((x) => x.slug === section);
  if (!r) notFound();
  const fr = lang === "fr";
  const contenu = contenus[r.slug];

  return (
    <>
      <PageHead eyebrow={fr ? "Congrégation" : "Congregation"} title={r.titre[lang]} intro={r.resume[lang]} />
      <div className="mx-auto max-w-6xl px-4 pb-16 grid gap-10 lg:grid-cols-[16rem_1fr]">
        <nav aria-label={fr ? "Rubriques de la Congrégation" : "Congregation sections"} className="mt-10">
          <ul className="border-l border-trait">
            {rubriques.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/${lang}/congregation/${x.slug}`}
                  aria-current={x.slug === r.slug ? "page" : undefined}
                  className={`block -ml-px border-l-2 px-4 py-2 text-sm ${
                    x.slug === r.slug
                      ? "border-or font-semibold text-bordeaux"
                      : "border-transparent text-gris hover:text-bordeaux"
                  }`}
                >
                  {x.titre[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-6">
          {r.slug === "missions" && (
            <div className="grid place-items-center h-72 rounded-md border border-dashed border-trait bg-creme text-sm text-gris text-center px-6">
              {fr
                ? "Carte des communautés et missions : elle s'affichera dès que les adresses ou coordonnées GPS seront fournies."
                : "Map of communities and missions: it will appear once addresses or GPS coordinates are supplied."}
            </div>
          )}
          {r.slug === "photos" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-md bg-creme border border-trait" />
              ))}
            </div>
          )}
          {r.slug === "charisme" && (
            <Image src="/images/saint-francois-de-sales.jpg" alt={fr ? "Portrait de saint François de Sales" : "Portrait of Saint Francis de Sales"} width={470} height={700} className="h-80 w-auto rounded-md float-right ml-6 mb-2" />
          )}
          {contenu && (
            <div className="space-y-4 text-lg leading-relaxed text-encre/90">
              {contenu.paragraphes[lang].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          {contenu ? (
            <p className="clear-both text-xs text-gris">
              {fr ? "Sources : " : "Sources: "}{contenu.source}
              {fr ? " Texte à faire valider par la Congrégation." : " Text to be validated by the Congregation."}
            </p>
          ) : (
            <Pending>{r.attendu[lang]}</Pending>
          )}
        </div>
      </div>
    </>
  );
}
