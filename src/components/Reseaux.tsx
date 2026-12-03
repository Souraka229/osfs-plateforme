import { reseaux } from "@/lib/social";
import type { Locale } from "@/lib/i18n";

const items = [
  { key: "facebook", label: "Facebook", color: "#1877f2" },
  { key: "tiktok", label: "TikTok", color: "#111111" },
  { key: "youtube", label: "YouTube", color: "#ff0000" },
] as const;

export default function Reseaux({ lang, dark = false }: { lang: Locale; dark?: boolean }) {
  const fr = lang === "fr";
  return (
    <div>
      <p className={`text-xs uppercase tracking-[0.2em] ${dark ? "text-white/70" : "text-gris"}`}>
        {fr ? "Suivez-nous" : "Follow us"}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((i) => {
          const url = reseaux[i.key];
          const base = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold";
          return (
            <li key={i.key}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className={`${base} text-white hover:brightness-110`} style={{ background: i.color }}>
                  <span aria-hidden className="h-2 w-2 rounded-full bg-white/90" />
                  {i.label}
                </a>
              ) : (
                <span
                  title={fr ? "Lien à confirmer par les OSFS" : "Link to be confirmed by the OSFS"}
                  className={`${base} border border-dashed ${dark ? "border-white/40 text-white/60" : "border-trait text-gris"}`}
                >
                  {i.label} · {fr ? "bientôt" : "soon"}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
