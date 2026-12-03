"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

export default function LangSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname() || `/${lang}`;
  const rest = pathname.replace(/^\/(fr|en)/, "");
  return (
    <div className="flex gap-2" aria-label="Langue / Language">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`uppercase font-semibold px-1 ${
            l === lang ? "underline underline-offset-4 decoration-or decoration-2" : "opacity-70 hover:opacity-100"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
