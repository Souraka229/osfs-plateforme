"use client";

import { useState } from "react";

export type Carte = {
  id: string;
  titre: string;
  badge?: string;
  couleur: string;
  resume: string;
  details: string[];
  cta?: { label: string; href: string };
};

// Grille de cartes cliquables : un clic ouvre le détail sous la grille (onglets accessibles).
export default function CartesInteractives({
  cartes,
  colonnes = "md:grid-cols-3",
  fermer = "Fermer",
}: {
  cartes: Carte[];
  colonnes?: string;
  fermer?: string;
}) {
  const [actif, setActif] = useState<string | null>(null);
  const sel = cartes.find((c) => c.id === actif);

  return (
    <div>
      <div role="tablist" className={`grid gap-3 ${colonnes}`}>
        {cartes.map((c) => {
          const on = c.id === actif;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={on}
              aria-controls={`panneau-${c.id}`}
              onClick={() => setActif(on ? null : c.id)}
              className={`text-left rounded-md border-2 p-5 transition-all hover:-translate-y-1 hover:shadow-lg ${on ? "bg-creme shadow-md" : "bg-white border-trait"}`}
              style={{ borderColor: on ? c.couleur : undefined, borderTop: `5px solid ${c.couleur}` }}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif text-xl">{c.titre}</h3>
                {c.badge && (
                  <span className="shrink-0 rounded-full bg-or px-2.5 py-0.5 text-xs font-semibold text-bordeaux-deep">{c.badge}</span>
                )}
              </div>
              <p className="mt-2 text-sm text-gris">{c.resume}</p>
              <span className="mt-4 inline-block text-sm font-semibold" style={{ color: c.couleur }}>
                {on ? "−" : "+"} {on ? fermer : "Détails"}
              </span>
            </button>
          );
        })}
      </div>

      {sel && (
        <div
          id={`panneau-${sel.id}`}
          role="tabpanel"
          className="mt-3 rounded-md border border-trait bg-creme p-6 md:p-8"
          style={{ borderLeft: `6px solid ${sel.couleur}` }}
        >
          <h3 className="font-serif text-2xl md:text-3xl">{sel.titre}</h3>
          <ul className="mt-4 space-y-2 text-encre/90 list-disc pl-5">
            {sel.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {sel.cta && (
            <a href={sel.cta.href} className="mt-6 inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white" style={{ background: sel.couleur }}>
              {sel.cta.label}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
