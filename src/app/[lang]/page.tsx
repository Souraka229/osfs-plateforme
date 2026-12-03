import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dict } from "@/lib/dict";
import { rubriques } from "@/lib/congregation";
import Tuile from "@/components/Tuile";
import { entityColor, hasLocale, type Entity } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dict[lang];
  const fr = lang === "fr";
  const L = (p: string) => `/${lang}/${p}`;

  const raccourcis = [
    { href: L("cantine"), label: fr ? "Réserver la Grande Cantine" : "Book the Grande Cantine" },
    { href: L("marathon"), label: fr ? "S'inscrire au Marathon" : "Register for the Marathon" },
    { href: L("dons"), label: fr ? "Faire un don" : "Donate" },
    { href: L("contact"), label: "Contact" },
  ];

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="grid gap-3 md:grid-cols-[1.5fr_1fr] md:grid-rows-[repeat(2,minmax(13rem,1fr))]">
          <Tuile href={L("congregation")} title={t.nav.congregation} color={entityColor.congregation} name="congregation" className="md:row-span-2 min-h-72" />
          <Tuile href={L("ecole")} title={t.nav.ecole} color={entityColor.ecole} name="ecole" />
          <div className="grid grid-cols-2 gap-3">
            <Tuile href={L("cantine")} title="Cantine" color={entityColor.cantine} name="cantine" />
            <Tuile href={L("marathon")} title="Marathon" color={entityColor.marathon} name="marathon" />
          </div>
        </div>

        <p className="mt-10 max-w-3xl font-serif text-2xl md:text-3xl leading-snug text-encre">
          {t.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {raccourcis.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="rounded-full border-2 border-bordeaux px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-bordeaux hover:bg-bordeaux hover:text-white"
            >
              {r.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="text-3xl text-bordeaux">{t.nav.congregation}</h2>
        <div className="mt-6 grid gap-px bg-trait border border-trait rounded-md overflow-hidden grid-cols-2 lg:grid-cols-4">
          {rubriques.map((r) => (
            <Link key={r.slug} href={L(`congregation/${r.slug}`)} className="group bg-white p-5 hover:bg-creme transition-colors">
              <h3 className="text-lg text-encre group-hover:text-bordeaux">{r.titre[lang]}</h3>
              <p className="mt-1.5 text-sm text-gris leading-snug">{r.resume[lang]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 grid gap-10 md:grid-cols-[1.2fr_1fr] items-center">
        <div>
          <h2 className="text-5xl md:text-6xl" style={{ color: entityColor.marathon }}>
            {t.nav.marathon}
          </h2>
          <p className="mt-5 max-w-lg text-gris leading-relaxed">{t.home.spaces.marathon}</p>
          <Link href={L("marathon")} className="mt-6 inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white" style={{ background: entityColor.marathon }}>
            {fr ? "En savoir plus" : "Learn more"}
          </Link>
        </div>
        <div className="rounded-md bg-creme p-8 grid place-items-center">
          <Image src="/blason.png" alt="Blason des OSFS" width={254} height={300} className="h-56 w-auto" />
        </div>
      </section>

      <section className="border-t border-trait">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-3xl text-bordeaux">{t.home.newsTitle}</h2>
          <ul className="mt-6 divide-y divide-trait border-y border-trait">
            {t.home.sampleNews.map((n) => (
              <li key={n.title} className="py-5 flex gap-4">
                <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: entityColor[n.entity as Entity] }} aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-wider text-gris">{t.home.entityLabel[n.entity as Entity]}</p>
                  <h3 className="mt-1 text-lg font-semibold">{n.title}</h3>
                  <p className="mt-1 text-sm text-gris">{n.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
