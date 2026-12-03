import Image from "next/image";
import Link from "next/link";
import Reseaux from "./Reseaux";
import { dict } from "@/lib/dict";
import { routes, type Locale } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Locale }) {
  const t = dict[lang];
  return (
    <footer className="bg-bordeaux-deep text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <Image src="/blason.png" alt="" width={51} height={60} className="h-14 w-auto mb-3" />
          <p className="font-serif text-xl text-or">OSFS</p>
          <p className="text-xs uppercase tracking-widest opacity-70">Vive + Jésus</p>
          <p className="mt-2 text-sm opacity-90">{t.siteName}</p>
          <p className="mt-3 text-sm italic opacity-80">{t.tagline}</p>
          <div className="mt-5"><Reseaux lang={lang} dark /></div>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm content-start">
          {routes.map((r) => (
            <li key={r}>
              <Link href={`/${lang}/${r}`} className="hover:text-or">
                {t.nav[r]}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="text-sm space-y-2">
          <li>
            <Link href={`/${lang}/contact`} className="hover:text-or">
              {t.footer.legal}
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/contact`} className="hover:text-or">
              {t.footer.privacy}
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/admin`} className="hover:text-or">
              {t.nav.admin}
            </Link>
          </li>
        </ul>
      </div>
      <div className="border-t border-white/15 text-center text-xs py-4 opacity-80">
        © 2026 OSFS. {t.footer.rights}
      </div>
    </footer>
  );
}
