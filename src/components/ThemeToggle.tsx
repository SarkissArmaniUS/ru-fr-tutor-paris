"use client";

import { useSyncExternalStore } from "react";

const EVENT = "themechange";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

function readTheme(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function persist(theme: "dark" | "light"): void {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    return;
  }
}

type ThemeToggleProps = {
  label: string;
};

export default function ThemeToggle({ label }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light");

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    persist(next);
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-base hover:bg-slate-100"
    >
      {theme === "dark" ? "☀" : "☾"}
    </button>
  );
}
