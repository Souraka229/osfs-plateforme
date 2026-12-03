import Image from "next/image";
import { photo } from "@/lib/photo";

// Grand bandeau de page : photo plein cadre si elle existe, sinon aplat de la couleur de l'entité.
export default function PageHead({
  title,
  intro,
  eyebrow,
  color = "#7a1230",
  photoName,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  color?: string;
  photoName?: string;
  children?: React.ReactNode;
}) {
  const src = photoName ? photo(photoName) : null;
  return (
    <section className="relative isolate overflow-hidden text-white" style={{ background: color }}>
      {src ? (
        <Image src={src} alt="" fill priority sizes="100vw" className="object-cover -z-10" />
      ) : (
        <Image src="/blason.png" alt="" width={254} height={300} className="absolute -right-6 -bottom-10 -z-10 h-96 w-auto opacity-10" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-28 grid gap-8 md:grid-cols-[1.5fr_1fr] items-end">
        <div>
          {eyebrow && (
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
              <span className="h-0.5 w-10 bg-or" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-5 text-4xl md:text-7xl font-semibold leading-[1.02]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg text-white/85">{intro}</p>}
        </div>
        {children && <div className="text-encre">{children}</div>}
      </div>
    </section>
  );
}

export function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl md:text-3xl text-bordeaux">{title}</h2>
      <div className="mt-4 text-encre/90 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function Pending({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-md border border-or bg-or-soft px-4 py-3 text-sm">{children}</p>
  );
}

// Bandeau de repères chiffrés ou textuels (valeur + libellé).
export function Faits({
  items,
  color = "#7a1230",
}: {
  items: { valeur: string; libelle: string }[];
  color?: string;
}) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-trait border border-trait rounded-md overflow-hidden">
      {items.map((i) => (
        <div key={i.libelle} className="bg-white p-5">
          <dt className="text-xs uppercase tracking-wider text-gris">{i.libelle}</dt>
          <dd className="mt-1 font-serif text-2xl" style={{ color }}>
            {i.valeur}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Carte d'information posée à côté du titre, comme sur les maquettes Dribbble.
export function CarteInfo({
  titre,
  lignes,
  color = "#7a1230",
}: {
  titre: string;
  lignes: string[];
  color?: string;
}) {
  return (
    <aside className="rounded-md border border-trait bg-white p-5 shadow-sm" style={{ borderLeft: `4px solid ${color}` }}>
      <h2 className="font-serif text-lg">{titre}</h2>
      <ul className="mt-2 space-y-1.5 text-sm text-gris">
        {lignes.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </aside>
  );
}
