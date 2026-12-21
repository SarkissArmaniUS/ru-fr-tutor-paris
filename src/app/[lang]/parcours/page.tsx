import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BookingButton from "@/components/BookingButton";
import { LEGAL_INFO } from "@/config/legal";
import { isLocale } from "@/i18n/config";
import { alternatesFor } from "@/i18n";
import { extra } from "@/i18n/extra";

export async function generateMetadata({ params }: PageProps<"/[lang]/parcours">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = extra[lang].pages.programme;
  return {
    title: copy.title,
    description: copy.intro,
    alternates: alternatesFor(lang, "/parcours"),
  };
}

export default async function Programme({ params }: PageProps<"/[lang]/parcours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = extra[lang].pages.programme;
  const booking = extra[lang].booking;

  return (
    <main className="flex-1 px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-[#0c0c4f] sm:text-5xl">{copy.title}</h1>
        <p className="mt-6 text-lg text-slate-700">{copy.intro}</p>

        <ol className="mt-12 space-y-6">
          {copy.steps.map((step, index) => (
            <li key={step.title} className="flex gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7a0000] font-bold text-white">
                {index + 1}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-[#0c0c4f]">{step.title}</h2>
                <p className="mt-1 text-slate-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-sm text-slate-500">{copy.note}</p>

        <div className="mt-12">
          <BookingButton
            label={booking.trigger}
            preselect="trial"
            copy={booking}
            email={LEGAL_INFO.email}
            className="rounded-lg bg-[#0c0c4f] px-7 py-3 font-semibold text-white hover:bg-[#1a1a70]"
          />
        </div>
      </div>
    </main>
  );
}
