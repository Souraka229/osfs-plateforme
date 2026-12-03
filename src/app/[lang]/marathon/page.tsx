import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { champsInscription } from "@/lib/marathon-fields";
import { Pending } from "@/components/PageHead";
import DemandeForm from "@/components/DemandeForm";
import CartesInteractives from "@/components/CartesInteractives";

const vert = entityColor.marathon;

export default async function Page({ params }: PageProps<"/[lang]/marathon">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;

  const courses = [
    { km: "5", nom: fr ? "Course Kids" : "Kids race", prix: "3 000", ext: "13 120" },
    { km: "10", nom: fr ? "Course Junior" : "Junior race", prix: "3 000", ext: "17 715" },
    { km: "21,1", nom: fr ? "Semi-marathon" : "Half marathon", prix: "4 000", ext: "19 680" },
    { km: "42,195", nom: fr ? "Grand marathon" : "Full marathon", prix: "5 000", ext: "32 800" },
    { km: "42,195", nom: fr ? "Marathon duo" : "Duo marathon", prix: "5 000", ext: "32 800" },
  ];

  const chiffres = [
    { v: "2007", l: fr ? "Première édition" : "First edition" },
    { v: "≈ 1 000", l: fr ? "Coureurs" : "Runners" },
    { v: "5", l: fr ? "Formats de course" : "Race formats" },
    { v: fr ? "13 févr. 2027" : "13 Feb 2027", l: fr ? "Prochaine édition" : "Next edition" },
  ];

  return (
    <>
      {/* Héros plein cadre */}
      <section className="relative isolate overflow-hidden bg-neutral-900 text-white">
        <Image src="/photos/marathon.jpg" alt="" fill priority sizes="100vw" className="object-cover -z-10 opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/55 to-black/60" />
        <div className="mx-auto max-w-6xl px-4 pt-24 pb-40 md:pt-36 md:pb-48">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
            <span className="h-0.5 w-10 bg-or" />
            {fr ? "Parakou, Bénin" : "Parakou, Benin"}
          </p>
          <h1 className="mt-5 text-5xl md:text-8xl font-semibold leading-[0.98]">
            {fr ? "Marathon" : "Salesian"}
            <br />
            {fr ? "salésien" : "Marathon"}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            {fr
              ? "Courir, prier et réfléchir ensemble. Des coureurs de plusieurs pays et continents."
              : "Running, praying and reflecting together. Runners from several countries and continents."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inscription" className="rounded-full bg-or px-7 py-3 text-sm font-semibold uppercase tracking-wide text-bordeaux-deep hover:brightness-95">
              {fr ? "S'inscrire" : "Register"}
            </a>
            <a href="#editions" className="rounded-full border-2 border-white/70 px-7 py-3 text-sm font-semibold uppercase tracking-wide hover:bg-white/10">
              {fr ? "Les éditions" : "Editions"}
            </a>
          </div>
        </div>
      </section>

      {/* Chiffres qui chevauchent le héros */}
      <div className="mx-auto -mt-20 max-w-6xl px-4 relative">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-trait rounded-md overflow-hidden shadow-xl border border-trait">
          {chiffres.map((x) => (
            <div key={x.l} className="bg-white p-6">
              <dd className="font-serif text-4xl md:text-5xl" style={{ color: vert }}>{x.v}</dd>
              <dt className="mt-1 text-xs uppercase tracking-wider text-gris">{x.l}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[11px] text-gris">
          {fr ? "Sources : marathon-salesien-parakou.com, oblates.org et desaleswa.org. À faire valider (une autre source cite le 8 février 2027)." : "Sources: marathon-salesien-parakou.com, oblates.org and desaleswa.org. To be validated (another source gives 8 February 2027)."}
        </p>
      </div>

      {/* Devise */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="font-serif text-3xl md:text-5xl leading-snug text-encre">
          {fr ? "« Il faut tout faire par amour, et rien par force. »" : "“We must do all by love, and nothing by force.”"}
        </p>
        <p className="mt-4 text-sm uppercase tracking-[0.2em] text-gris">Saint François de Sales</p>
      </section>

      {/* Galerie */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-3 gap-3 h-52 md:h-80">
          {["marathon-1", "marathon-2", "marathon-3"].map((n) => (
            <div key={n} className="relative overflow-hidden rounded-md">
              <Image src={`/photos/${n}.jpg`} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-gris">
          {fr ? "Photos d'illustration provisoires (Unsplash). À remplacer par les photos du Marathon de Parakou." : "Temporary illustration photos (Unsplash). To be replaced by photos of the Parakou Marathon."}
        </p>
      </section>

      {/* Éditions */}
      <section id="editions" className="mx-auto max-w-6xl px-4 py-20 scroll-mt-24">
        <h2 className="text-4xl md:text-5xl">{fr ? "Les éditions" : "Editions"}</h2>
        <ol className="mt-8 border-l-2" style={{ borderColor: vert }}>
          <li className="pl-6 pb-8">
            <p className="text-sm font-semibold" style={{ color: vert }}>10 {fr ? "février" : "February"} 2024</p>
            <p className="font-serif text-2xl">{fr ? "16e édition" : "16th edition"}</p>
            <p className="text-gris">{fr ? "Environ 1 100 participants, avec des athlètes de plusieurs pays." : "About 1,100 participants, with athletes from several countries."}</p>
          </li>
          <li className="pl-6 pb-8">
            <p className="text-sm font-semibold" style={{ color: vert }}>2007</p>
            <p className="font-serif text-2xl">{fr ? "Première édition" : "First edition"}</p>
          </li>
        </ol>
        <Pending>
          {fr
            ? "Autres éditions, pays représentés, partenaires, photographies et résultats : à fournir par le responsable du Marathon."
            : "Other editions, countries represented, partners, photographs and results: to be supplied by the Marathon manager."}
        </Pending>
      </section>

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-6xl px-4 pb-20 scroll-mt-24">
        <h2 className="text-4xl md:text-5xl">{fr ? "Les courses" : "The races"}</h2>
        <div className="mt-8">
          <CartesInteractives
            colonnes="sm:grid-cols-2 lg:grid-cols-5"
            fermer={fr ? "Fermer" : "Close"}
            cartes={courses.map((x, i) => ({
              id: `course-${i}`,
              titre: `${x.km} km`,
              couleur: vert,
              resume: `${x.nom}, ${x.prix} FCFA`,
              details: [
                `${x.nom} : ${x.km} km`,
                `${fr ? "Tarif Bénin" : "Benin fee"} : ${x.prix} FCFA`,
                `${fr ? "Tarif hors Bénin" : "Outside Benin fee"} : ${x.ext} FCFA`,
                fr ? "Heure de départ : à confirmer" : "Start time: to be confirmed",
              ],
              cta: { label: fr ? "S'inscrire à cette course" : "Register for this race", href: "#inscription" },
            }))}
          />
        </div>
        <p className="mt-3 text-xs text-gris">
          {fr ? "Tarifs et horaires de départ (« à confirmer ») d'après marathon-salesien-parakou.com, à valider par l'organisation." : "Fees and start times (“to be confirmed”) from marathon-salesien-parakou.com, to be validated by the organisers."}
        </p>
      </section>

      {/* Inscription */}
      <section id="inscription" className="bg-creme border-y border-trait scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-4xl md:text-5xl">{fr ? "Inscription" : "Registration"}</h2>
            <p className="mt-4 text-gris">
              {fr
                ? "Remplissez le formulaire. Seules les données nécessaires sont demandées."
                : "Fill in the form. Only necessary data is requested."}
            </p>
            <Pending>
              {c.notConnected}{" "}
              {fr
                ? "À préciser : distances et catégories, tarifs, pièces à fournir, capacité, dossards, annulations et remboursements."
                : "To be defined: distances and categories, fees, documents, capacity, bib numbers, cancellations and refunds."}
            </Pending>
          </div>
          <div className="rounded-md bg-white border border-trait p-6 md:p-8 shadow-sm">
            <DemandeForm
              type="marathon"
              fields={champsInscription(lang)}
              labels={{ send: c.send, consent: c.consent, thanks: c.thanks, error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry." }}
            />
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl">{fr ? "Sponsors et partenaires" : "Sponsors and partners"}</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="h-24 rounded-md border border-trait grid place-items-center text-center px-2">
            <span className="font-semibold">BOA Bénin</span>
            <span className="text-[11px] text-gris">{fr ? "Sponsor, édition 2023" : "Sponsor, 2023 edition"}</span>
          </div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 rounded-md border border-dashed border-trait grid place-items-center text-xs text-gris">
              Logo
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-gris">
          {fr ? "Liste officielle, logos (fournis par chaque partenaire) et niveaux de partenariat à confirmer. " : "Official list, logos (supplied by each partner) and partnership levels to be confirmed. "}
          <Link href={`/${lang}/contact`} className="underline underline-offset-4 text-bordeaux">
            {fr ? "Devenir partenaire" : "Become a partner"}
          </Link>
        </p>
      </section>
    </>
  );
}
