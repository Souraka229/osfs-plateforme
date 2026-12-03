"use client";

import { useState } from "react";
import { anneeScolaire, statutDuJour } from "@/lib/calendrier";

type L = { months: string[]; days: string[]; free: string; school: string; booked: string; prev: string; next: string };

const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export default function CalendrierCantine({ l }: { l: L }) {
  const [cur, setCur] = useState({
    y: Number(anneeScolaire.rentree.slice(0, 4)),
    m: Number(anneeScolaire.rentree.slice(5, 7)) - 1,
  });
  const first = new Date(cur.y, cur.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const nb = new Date(cur.y, cur.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: nb }, (_, i) => i + 1),
  ];

  const go = (delta: number) => {
    const d = new Date(cur.y, cur.m + delta, 1);
    setCur({ y: d.getFullYear(), m: d.getMonth() });
  };

  const style = {
    libre: "bg-green-50 text-green-900 border-green-200",
    cours: "bg-gray-100 text-gray-400 border-gray-200 line-through",
    reserve: "bg-red-50 text-red-800 border-red-200",
  } as const;

  return (
    <div className="rounded-lg border border-trait p-4 max-w-md">
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => go(-1)} aria-label={l.prev} className="px-3 py-1 rounded border border-trait">‹</button>
        <strong className="font-serif text-lg">
          {l.months[cur.m]} {cur.y}
        </strong>
        <button onClick={() => go(1)} aria-label={l.next} className="px-3 py-1 rounded border border-trait">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gris mb-1">
        {l.days.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (d === null) return <span key={`v${i}`} />;
          const dow = new Date(cur.y, cur.m, d).getDay();
          const s = statutDuJour(iso(cur.y, cur.m, d), dow);
          return (
            <span
              key={d}
              title={s === "libre" ? l.free : s === "cours" ? l.school : l.booked}
              className={`grid place-items-center h-9 rounded border text-sm ${style[s]}`}
            >
              {d}
            </span>
          );
        })}
      </div>
      <ul className="mt-4 flex flex-wrap gap-3 text-xs">
        <li><span className="inline-block h-3 w-3 rounded bg-green-200 mr-1" />{l.free}</li>
        <li><span className="inline-block h-3 w-3 rounded bg-gray-200 mr-1" />{l.school}</li>
        <li><span className="inline-block h-3 w-3 rounded bg-red-200 mr-1" />{l.booked}</li>
      </ul>
    </div>
  );
}
