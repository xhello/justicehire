import Image from "next/image";
import Link from "next/link";
import seal from "@/assets/brand/seal.png";
import type { Locale } from "@/i18n/config";

/** The round red "365" seal from the TCMSALUD logo on tcmsalud.com. */
export function BrandMark({ size = 44 }: { size?: number }) {
  return <Image src={seal} alt="" width={size} height={size} className="brand__mark" />;
}

export function Brand({ lang, label, sub }: { lang: Locale; label: string; sub: string }) {
  return (
    <Link href={`/${lang}`} className="brand" aria-label={label}>
      <BrandMark />
      <span className="brand__text" aria-hidden="true">
        <span className="brand__name">TCMSALUD</span>
        <span className="brand__sub">{sub}</span>
      </span>
    </Link>
  );
}
