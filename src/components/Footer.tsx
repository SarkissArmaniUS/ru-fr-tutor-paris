import Link from "next/link";
import { LEGAL_INFO } from "@/config/legal";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

type FooterProps = {
  lang: Locale;
  dict: Dictionary;
};

export default function Footer({ lang, dict }: FooterProps) {
  return (
    <footer className="bg-[#0c0c4f] text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-lg font-bold text-white">{dict.meta.siteName}</p>
          <p>{LEGAL_INFO.fullName}</p>
          <p>{LEGAL_INFO.legalForm}</p>
        </div>
        <div className="space-y-2">
          <p>{LEGAL_INFO.address}</p>
          <p>
            <a className="underline" href={`tel:${LEGAL_INFO.phone.replace(/\s/g, "")}`}>
              {LEGAL_INFO.phone}
            </a>
          </p>
          <p>
            <a className="underline" href={`mailto:${LEGAL_INFO.email}`}>
              {LEGAL_INFO.email}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Link href={localePath(lang, "/mentions-legales")} className="font-semibold text-white underline">
            {dict.footer.legal}
          </Link>
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} {LEGAL_INFO.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
