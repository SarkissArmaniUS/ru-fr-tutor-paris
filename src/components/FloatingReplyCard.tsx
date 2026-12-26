"use client";

import { useEffect, useState } from "react";

type FloatingReplyCardProps = {
  label: string;
  title: string;
  closeLabel: string;
};

function CalendarIcon() {
  return (
    <svg
      width="26"
      height="26"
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
  );
}

export default function FloatingReplyCard({ label, title, closeLabel }: FloatingReplyCardProps) {
  const [aboutVisible, setAboutVisible] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const about = document.getElementById("about");
    const hero = document.getElementById("hero-reply-card");
    if (!about || !hero || typeof IntersectionObserver === "undefined") return;
    const aboutObserver = new IntersectionObserver(([entry]) => setAboutVisible(entry.isIntersecting), {
      threshold: 0.2,
    });
    const heroObserver = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), {
      threshold: 0.5,
    });
    aboutObserver.observe(about);
    heroObserver.observe(hero);
    return () => {
      aboutObserver.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  const visible = aboutVisible && !heroVisible;

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition duration-500 ease-out ${
        visible
          ? "translate-x-0 translate-y-0 opacity-100"
          : "pointer-events-none translate-x-6 translate-y-6 opacity-0"
      }`}
    >
      {expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          aria-label={closeLabel}
          className="relative w-72 rounded-2xl bg-white p-5 text-left text-slate-900 shadow-xl"
        >
          <span aria-hidden className="absolute right-5 top-5 h-3 w-3 rounded-full bg-emerald-400" />
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-100">
              <CalendarIcon />
            </div>
            <div className="min-w-0 pr-6">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="text-base font-bold leading-snug">{title}</p>
            </div>
          </div>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label={title}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xl"
        >
          <CalendarIcon />
          <span aria-hidden className="absolute right-1 top-1 h-3 w-3 rounded-full bg-emerald-400" />
        </button>
      )}
    </div>
  );
}
