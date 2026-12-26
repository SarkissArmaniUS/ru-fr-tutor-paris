import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import BookingButton from "@/components/BookingButton";
import ParallaxLayer from "@/components/ParallaxLayer";
import FloatingReplyCard from "@/components/FloatingReplyCard";
import JsonLd from "@/components/JsonLd";
import LevelExplorer from "@/components/LevelExplorer";
import { design } from "@/config/design";
import { LESSON_PRICE_EUR } from "@/data/pricing";
import { site } from "@/data/site";
import { LEGAL_INFO } from "@/config/legal";
import { isLocale, localePath } from "@/i18n/config";
import { alternatesFor, getDictionary } from "@/i18n";
import { extra } from "@/i18n/extra";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { alternates: alternatesFor(lang) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const copy = extra[lang];

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: dict.meta.siteName,
    url: `${site.url}${localePath(lang)}`,
    description: dict.meta.description,
    email: site.email,
    inLanguage: lang,
    areaServed: { "@type": "City", name: "Paris" },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const priceText = LESSON_PRICE_EUR > 0 ? `${LESSON_PRICE_EUR} €` : dict.pricing.comingSoon;

  const heroLayerStyle: CSSProperties = {
    top: "-25%",
    bottom: "-25%",
    backgroundImage: "linear-gradient(rgba(12,12,79,0.55), rgba(12,12,79,0.55)), url(/images/hero.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const aboutStyle: CSSProperties | undefined = design.withImages
    ? {
        backgroundImage: "linear-gradient(135deg, #0c0c4f, #7a0000), url(/images/about.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : undefined;

  const contactLayerStyle: CSSProperties = {
    top: "-25%",
    bottom: "-25%",
    backgroundImage: "linear-gradient(rgba(12,12,79,0.55), rgba(12,12,79,0.55)), url(/images/hero.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const bandLayerStyle: CSSProperties = {
    top: "-25%",
    bottom: "-25%",
    backgroundImage: "linear-gradient(rgba(12,12,79,0.45), rgba(12,12,79,0.45)), url(/images/band.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <main className="flex-1">
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={faqJsonLd} />

      <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-[#0c0c4f] pt-36 pb-20 text-white lg:min-h-[92vh]">
        {design.withImages && (
          <ParallaxLayer speed={0.3} maxShift={0.1} className="pointer-events-none absolute inset-x-0 -z-10" style={heroLayerStyle} />
        )}
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="rise max-w-3xl space-y-7">
            <p className="inline-flex items-center rounded-full border border-white/30 bg-white/90 px-5 py-2 text-sm font-medium text-slate-700 shadow-sm">
              {copy.badge}
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{dict.hero.h1}</h1>
            <p className="max-w-2xl text-lg text-slate-200">{dict.hero.lead}</p>
            <div className="pt-2">
              <BookingButton
                label={dict.hero.cta}
                preselect="trial"
                copy={copy.booking}
                email={LEGAL_INFO.email}
                className="rounded-lg bg-white px-7 py-3 font-semibold text-[#0c0c4f] hover:bg-slate-100"
              />
            </div>
          </div>
          <ParallaxLayer speed={0.25} maxShift={0.25} className="w-full shrink-0 lg:w-80">
            <div id="hero-reply-card" className="rise relative rounded-2xl bg-white p-5 text-slate-900 shadow-xl">
            <span aria-hidden className="absolute right-5 top-5 h-3 w-3 rounded-full bg-emerald-400" />
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-100">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8a6a2f"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className="min-w-0 pr-6">
                <p className="text-sm text-slate-500">{copy.replyCard.label}</p>
                <p className="text-lg font-bold leading-snug">{copy.replyCard.title}</p>
              </div>
            </div>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      <section className="bg-[#7a0000] px-6 py-14 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.banner.title}</h2>
          <p className="mt-4 max-w-3xl text-lg">{copy.banner.text}</p>
        </div>
      </section>

      <section id="about" className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{copy.about.heading}</h2>
            {design.withImages && (
              <div className="mt-10 aspect-[4/3] rounded-xl bg-[#0c0c4f]" style={aboutStyle} />
            )}
          </div>
          <div className="space-y-5 text-lg text-slate-700">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="scroll-mt-24 bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{dict.benefits.heading}</h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {dict.benefits.items.map((b) => (
              <li key={b.title} className="rounded-xl border-l-4 border-[#7a0000] bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#0c0c4f]">{b.title}</h3>
                <p className="mt-2 text-slate-600">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="levels" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{dict.levels.heading}</h2>
          <div className="mt-12">
            <LevelExplorer items={dict.levels.items} copy={copy.levelPreview} />
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{copy.levelGuide.title}</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-[#0c0c4f]">{copy.levelGuide.tableTitle}</h3>
              <table className="mt-6 w-full overflow-hidden rounded-xl bg-white text-left shadow-sm">
                <thead className="bg-slate-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">{copy.levelGuide.tableHead[0]}</th>
                    <th className="px-5 py-3 font-semibold">{copy.levelGuide.tableHead[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.levelGuide.rows.map((row) => (
                    <tr key={row.goal} className="border-t border-slate-200">
                      <td className="px-5 py-4">{row.goal}</td>
                      <td className="px-5 py-4 font-bold text-[#7a0000]">{row.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-sm text-slate-600">{copy.levelGuide.nextLevelNote}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-8">
              <h3 className="text-2xl font-bold text-[#0c0c4f]">{copy.levelGuide.trialTitle}</h3>
              <p className="mt-4 leading-relaxed text-slate-700">{copy.levelGuide.trialText}</p>
              <div className="mt-8">
                <BookingButton
                  label={copy.booking.trigger}
                  preselect="trial"
                  copy={copy.booking}
                  email={LEGAL_INFO.email}
                  className="rounded-lg bg-[#a8432f] px-6 py-3 font-semibold text-white hover:bg-[#8f3626]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{dict.pricing.heading}</h2>
          <div className="mt-12 flex items-center justify-between rounded-xl bg-white px-6 py-6 shadow-sm">
            <span className="text-lg">
              {dict.pricing.lessonLabel} <span className="text-slate-500">({dict.pricing.unit})</span>
            </span>
            <span className="text-xl font-bold text-[#7a0000]">{priceText}</span>
          </div>
          <p className="mt-4 text-xs text-slate-500">{dict.pricing.vat}</p>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{dict.faq.heading}</h2>
          <div className="mt-12 grid items-start gap-6 md:grid-cols-2">
            {dict.faq.items.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-slate-200 bg-white p-6 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-semibold text-[#0c0c4f]">
                  {item.question}
                  <span className="text-[#7a0000] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {design.withImages && (
        <div className="relative isolate h-[60vh] min-h-[320px] overflow-hidden bg-[#0c0c4f]">
          <ParallaxLayer speed={0.3} maxShift={0.1} className="pointer-events-none absolute inset-x-0 -z-10" style={bandLayerStyle} />
        </div>
      )}

      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-[#0c0c4f] px-6 py-20 text-white">
        {design.withImages && (
          <ParallaxLayer speed={0.3} maxShift={0.1} className="pointer-events-none absolute inset-x-0 -z-10" style={contactLayerStyle} />
        )}
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center text-slate-900 shadow-xl sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight text-[#0c0c4f] sm:text-4xl">{dict.contact.heading}</h2>
          <p className="mt-4 text-lg text-slate-600">{dict.contact.lead}</p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <BookingButton
              label={copy.booking.trigger}
              preselect="lesson"
              copy={copy.booking}
              email={LEGAL_INFO.email}
              className="rounded-lg bg-[#a8432f] px-6 py-3 font-semibold text-white hover:bg-[#8f3626]"
            />
            <a href={`tel:${LEGAL_INFO.phone.replace(/\s/g, "")}`} className="underline">
              {LEGAL_INFO.phone}
            </a>
            <a href={`mailto:${LEGAL_INFO.email}`} className="underline">
              {LEGAL_INFO.email}
            </a>
          </div>
        </div>
      </section>
      <FloatingReplyCard label={copy.replyCard.label} title={copy.replyCard.title} closeLabel={copy.header.close} />
    </main>
  );
}
