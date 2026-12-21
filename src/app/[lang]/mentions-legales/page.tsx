import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LEGAL_INFO } from "@/config/legal";
import { isLocale } from "@/i18n/config";
import { alternatesFor, getDictionary } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/mentions-legales">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return {
    title: dict.legal.title,
    description: dict.legal.ipText,
    alternates: alternatesFor(lang, "/mentions-legales"),
    robots: { index: true, follow: true },
  };
}

export default async function MentionsLegales({ params }: PageProps<"/[lang]/mentions-legales">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const l = dict.legal;

  return (
    <main className="mx-auto max-w-3xl flex-1 px-6 pb-16 pt-36">
      <h1 className="text-4xl font-bold tracking-tight">{l.title}</h1>

      <section className="mt-10 space-y-3">
        <h2 className="text-2xl font-semibold">{l.publisher}</h2>
        <p>
          {LEGAL_INFO.fullName}, {LEGAL_INFO.legalForm}
        </p>
        <p>
          {l.address} : {LEGAL_INFO.address}
        </p>
        <p>
          {l.phone} :{" "}
          <a className="underline" href={`tel:${LEGAL_INFO.phone.replace(/\s/g, "")}`}>
            {LEGAL_INFO.phone}
          </a>
        </p>
        <p>
          {l.email} :{" "}
          <a className="underline" href={`mailto:${LEGAL_INFO.email}`}>
            {LEGAL_INFO.email}
          </a>
        </p>
        <p>
          {l.siret} : {LEGAL_INFO.siret}
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-2xl font-semibold">{l.director}</h2>
        <p>{LEGAL_INFO.publicationDirector}</p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-2xl font-semibold">{l.host}</h2>
        <p>{LEGAL_INFO.host.name}</p>
        <p>
          {l.address} : {LEGAL_INFO.host.address}
        </p>
        <p>
          {l.website} :{" "}
          <a className="underline" href={LEGAL_INFO.host.website} rel="noopener noreferrer" target="_blank">
            {LEGAL_INFO.host.website}
          </a>
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-2xl font-semibold">{l.ip}</h2>
        <p>{l.ipText}</p>
      </section>
    </main>
  );
}
