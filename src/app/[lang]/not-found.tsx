import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function NotFound() {
  const current = await rootLang();
  const locale: Locale = current && isLocale(current) ? current : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold">{dict.notFound.title}</h1>
      <p className="mt-4 text-slate-600">{dict.notFound.text}</p>
      <Link href={`/${locale}`} className="mt-8 font-semibold text-blue-900 underline">
        {dict.notFound.back}
      </Link>
    </main>
  );
}
