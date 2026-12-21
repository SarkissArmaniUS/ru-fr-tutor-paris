import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    siteName: "French lessons in Paris",
    title: "French lessons in Paris with a professional tutor",
    description:
      "French lessons in Paris with a professional tutor: levels A1 to C2, conversation, business French, DELF/DALF exam preparation. Free trial lesson.",
  },
  hero: {
    h1: "French lessons in Paris with a professional tutor",
    lead: "Personalised lessons for every level, from A1 to C2: conversation, business French and DELF and DALF exam preparation.",
    cta: "Book a trial lesson",
  },
  benefits: {
    heading: "Why take French lessons in Paris with me?",
    items: [
      { title: "Tailored programme", text: "Each lesson adapts to your goals, your schedule and your level." },
      { title: "All levels", text: "From beginner A1 to full mastery at C2." },
      { title: "Business French", text: "Professional vocabulary, emails, meetings and negotiations." },
      { title: "DELF / DALF preparation", text: "Practice with official exam tasks, under exam conditions." },
    ],
  },
  levels: {
    heading: "CEFR levels, from A1 to C2",
    items: [
      { code: "A1", name: "Beginner", text: "Introduce yourself and understand simple everyday phrases." },
      { code: "A2", name: "Elementary", text: "Exchange information on familiar and routine topics." },
      { code: "B1", name: "Intermediate", text: "Handle most common everyday situations." },
      { code: "B2", name: "Upper intermediate", text: "Discuss a wide range of topics fluently." },
      { code: "C1", name: "Advanced", text: "Express yourself spontaneously and in a structured way." },
      { code: "C2", name: "Mastery", text: "Understand and express yourself with high precision." },
    ],
  },
  pricing: {
    heading: "Pricing",
    lessonLabel: "Private lesson",
    unit: "1 hour",
    comingSoon: "Price to be announced",
    vat: "VAT not applicable: TVA non applicable, article 293 B du CGI",
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "Which French levels do you teach?",
        answer: "Lessons are open to every level, from A1 (beginner) to C2 (mastery), following the CEFR scale.",
      },
      {
        question: "Do you prepare students for the DELF and DALF exams?",
        answer: "Yes. I prepare students for the DELF and DALF, practising tasks in the official exam format.",
      },
      {
        question: "Do you offer business French?",
        answer: "Yes. Lessons cover business vocabulary, correspondence, meetings and negotiations.",
      },
      {
        question: "How do I book a trial lesson?",
        answer: "Write or call me using the details in the Contact section. The first trial lesson is free.",
      },
    ],
  },
  contact: {
    heading: "Contact",
    lead: "To book your trial lesson, call or write to me.",
  },
  footer: {
    legal: "Legal notice",
  },
  legal: {
    title: "Legal notice",
    publisher: "Publisher",
    director: "Publication director",
    host: "Host",
    address: "Address",
    phone: "Phone",
    email: "Email",
    siret: "SIRET number",
    website: "Website",
    ip: "Intellectual property",
    ipText:
      "All content on this site (text, images, layout) is protected by copyright. Any reproduction, even partial, without the publisher's written permission is prohibited.",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist.",
    back: "Back to home",
  },
};
