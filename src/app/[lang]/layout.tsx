import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TopBar from "@/components/TopBar";
import Intro from "@/components/Intro";
import { LEGAL_INFO } from "@/config/legal";
import { alternatesFor } from "@/i18n/alternates";
import { isLocale, locales, localePath, ogLocales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { extra } from "@/i18n/extra";
import { site } from "@/data/site";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s | ${dict.meta.siteName}`,
    },
    description: dict.meta.description,
    applicationName: dict.meta.siteName,
    alternates: alternatesFor(lang),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      locale: ogLocales[lang],
      title: dict.meta.title,
      description: dict.meta.description,
      url: localePath(lang),
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: dict.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [site.ogImage],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0c0c4f",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning className={`${geistSans.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}",
          }}
        />
        <Intro siteName={dict.meta.siteName} />
        <TopBar intlLocale={ogLocales[lang].replace("_", "-")} copy={extra[lang].topBar} />
        <Header lang={lang} siteName={dict.meta.siteName} copy={extra[lang]} email={LEGAL_INFO.email} />
        {children}
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
