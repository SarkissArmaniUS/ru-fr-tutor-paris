export interface Dictionary {
  meta: {
    siteName: string;
    title: string;
    description: string;
  };
  hero: {
    h1: string;
    lead: string;
    cta: string;
  };
  benefits: {
    heading: string;
    items: { title: string; text: string }[];
  };
  levels: {
    heading: string;
    items: { code: string; name: string; text: string }[];
  };
  pricing: {
    heading: string;
    lessonLabel: string;
    unit: string;
    comingSoon: string;
    vat: string;
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    heading: string;
    lead: string;
  };
  footer: {
    legal: string;
  };
  legal: {
    title: string;
    publisher: string;
    director: string;
    host: string;
    address: string;
    phone: string;
    email: string;
    siret: string;
    website: string;
    ip: string;
    ipText: string;
  };
  notFound: {
    title: string;
    text: string;
    back: string;
  };
}
