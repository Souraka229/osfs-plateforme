import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/photo";

export default function Tuile({
  href,
  title,
  color,
  name,
  className = "",
  small = false,
}: {
  href?: string;
  title: string;
  color: string;
  name: string;
  className?: string;
  small?: boolean;
}) {
  const src = photo(name);
  const inner = (
    <>
      {src && (
        <Image src={src} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      {!src && (
        <Image src="/blason.png" alt="" width={254} height={300} className="absolute right-4 top-4 h-24 w-auto opacity-25" />
      )}
      <span className={`absolute left-5 bottom-4 font-serif text-white drop-shadow ${small ? "text-xl" : "text-3xl"}`}>
        {title}
      </span>
    </>
  );
  const cls = `group relative block overflow-hidden rounded-md min-h-48 ${className}`;
  return href ? (
    <Link href={href} className={cls} style={{ background: color }}>
      {inner}
    </Link>
  ) : (
    <div className={cls} style={{ background: color }}>
      {inner}
    </div>
  );
}
