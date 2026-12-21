import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BookingButton from "@/components/BookingButton";
import { LEGAL_INFO } from "@/config/legal";
import { isLocale } from "@/i18n/config";
import { alternatesFor } from "@/i18n";
import { extra } from "@/i18n/extra";

export async function generateMetadata({ params }: PageProps<"/[lang]/professeur">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = extra[lang].pages.teacher;
  return {
    title: copy.title,
    description: copy.intro,
    alternates: alternatesFor(lang, "/professeur"),
  };
}

export default async function Teacher({ params }: PageProps<"/[lang]/professeur">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = extra[lang].pages.teacher;
  const booking = extra[lang].booking;

  return (
    <main className="flex-1 px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-[#0c0c4f] sm:text-5xl">{copy.title}</h1>
        <p className="mt-6 text-lg text-slate-700">{copy.intro}</p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-[#0c0c4f]">{copy.approachTitle}</h2>
          <ul className="mt-6 space-y-4 text-lg text-slate-700">
            {copy.approach.map((item) => (
              <li key={item} className="border-l-4 border-[#7a0000] pl-5">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-[#0c0c4f]">{copy.credentialsTitle}</h2>
          <p className="mt-4 text-slate-600">{copy.credentialsText}</p>
        </section>

        <div className="mt-12">
          <BookingButton
            label={booking.trigger}
            preselect="lesson"
            copy={booking}
            email={LEGAL_INFO.email}
            className="rounded-lg bg-[#0c0c4f] px-7 py-3 font-semibold text-white hover:bg-[#1a1a70]"
          />
        </div>
      </div>
    </main>
  );
}
