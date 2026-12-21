"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

const names: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ru: "Русский",
  uk: "Українська",
};

function Flag({ code }: { code: Locale }) {
  const common = { width: 16, height: 11, viewBox: "0 0 60 40", "aria-hidden": true, focusable: false } as const;
  switch (code) {
    case "fr":
      return (
        <svg {...common} className="rounded-[2px]">
          <rect width="20" height="40" fill="#0055A4" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#EF4135" />
        </svg>
      );
    case "en":
      return (
        <svg {...common} preserveAspectRatio="none" className="rounded-[2px]">
          <clipPath id="flag-gb-s"><path d="M0,0 v40 h60 v-40 z" /></clipPath>
          <clipPath id="flag-gb-t"><path d="M30,20 h30 v20 z v-20 h-30 z h-30 v-20 z v20 h30 z" /></clipPath>
          <g clipPath="url(#flag-gb-s)">
            <path d="M0,0 v40 h60 v-40 z" fill="#012169" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
            <path d="M0,0 L60,40 M60,0 L0,40" clipPath="url(#flag-gb-t)" stroke="#C8102E" strokeWidth="5" />
            <path d="M30,0 v40 M0,20 h60" stroke="#fff" strokeWidth="13" />
            <path d="M30,0 v40 M0,20 h60" stroke="#C8102E" strokeWidth="8" />
          </g>
        </svg>
      );
    case "ru":
      return (
        <svg {...common} className="rounded-[2px]">
          <rect width="60" height="14" fill="#fff" />
          <rect y="14" width="60" height="13" fill="#0039A6" />
          <rect y="27" width="60" height="13" fill="#D52B1E" />
        </svg>
      );
    case "uk":
      return (
        <svg {...common} className="rounded-[2px]">
          <rect width="60" height="20" fill="#0057B7" />
          <rect y="20" width="60" height="20" fill="#FFD700" />
        </svg>
      );
  }
}

const codes: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  ru: "RU",
  uk: "UK",
};

type LanguageSwitcherProps = {
  current: Locale;
};

export default function LanguageSwitcher({ current }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|ru|uk|fr)(?=\/|$)/, "");

  return (
    <nav
      aria-label="Langue / Language"
      className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white/90 p-0.5 text-xs font-medium shadow-sm"
    >
      {locales.map((code) => {
        const active = code === current;
        const href = code === defaultLocale ? rest || "/" : `/${code}${rest}`;
        return (
          <Link
            key={code}
            href={href}
            hrefLang={code}
            lang={code}
            title={names[code]}
            aria-label={names[code]}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-1 rounded-md px-2 py-1 transition ${
              active ? "bg-[#111] text-white" : "text-slate-700 hover:text-[#7a0000]"
            }`}
          >
            <Flag code={code} />
            <span>{codes[code]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
