"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BookingButton from "@/components/BookingButton";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { localePath, type Locale } from "@/i18n/config";
import type { ExtraCopy } from "@/i18n/extra";

type HeaderProps = {
  lang: Locale;
  siteName: string;
  copy: ExtraCopy;
  email: string;
};

export default function Header({ lang, siteName, copy, email }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const home = localePath(lang);
  const isHome = pathname === "/" || /^\/(en|ru|uk)\/?$/.test(pathname);
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const anchors = [
    { href: `${home}#benefits`, label: copy.nav.benefits },
    { href: `${home}#levels`, label: copy.nav.levels },
    { href: `${home}#pricing`, label: copy.nav.pricing },
    { href: `${home}#faq`, label: copy.nav.faq },
  ];
  const pages = [
    { href: localePath(lang, "/parcours"), label: copy.nav.programme },
    { href: localePath(lang, "/professeur"), label: copy.nav.teacher },
  ];
  const links = [...pages, ...anchors];

  const textClass = transparent ? "text-white" : "text-slate-700";
  const brandClass = transparent ? "text-white" : "text-[#0c0c4f]";

  return (
    <header
      className={`fixed inset-x-0 top-9 z-40 transition-colors duration-300 ${
        transparent
          ? "border-b border-transparent bg-transparent"
          : "border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href={home}
          className={`shrink-0 font-bold leading-tight ${
            transparent ? "max-w-[13rem] text-base sm:text-lg" : "whitespace-nowrap text-sm xl:text-base"
          } ${brandClass}`}
        >
          {siteName.split(" ").slice(0, -1).join(" ")}{" "}
          <span className={transparent ? "text-[#f0a58f]" : "text-[#a8432f]"}>{siteName.split(" ").slice(-1)}</span>
        </Link>

        <nav className={`hidden items-center gap-5 text-sm font-medium xl:flex ${textClass}`}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#7a0000]">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden xl:block">
            <LanguageSwitcher current={lang} />
          </div>
          <ThemeToggle label={copy.themeLabel} />
          <div className="hidden sm:block">
            <BookingButton
              label={copy.booking.trigger}
              preselect="lesson"
              copy={copy.booking}
              email={email}
              className="whitespace-nowrap rounded-lg bg-[#a8432f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8f3626]"
            />
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? copy.header.close : copy.header.menu}
            onClick={() => setOpen(!open)}
            className={`rounded-lg border px-3 py-2 text-sm font-semibold xl:hidden ${
              transparent ? "border-white/60 text-white" : "border-slate-200 text-[#0c0c4f]"
            }`}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-6 py-4 shadow-sm xl:hidden">
          <ul className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="block py-1 hover:text-[#7a0000]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <LanguageSwitcher current={lang} />
          </div>
          <div className="mt-4 sm:hidden" onClick={() => setOpen(false)}>
            <BookingButton
              label={copy.booking.trigger}
              preselect="lesson"
              copy={copy.booking}
              email={email}
              className="w-full rounded-lg bg-[#a8432f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#8f3626]"
            />
          </div>
        </nav>
      )}
    </header>
  );
}
