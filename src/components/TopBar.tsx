"use client";

import { useState, useSyncExternalStore } from "react";
import { SCHEDULE, SCHEDULE_TIMEZONE } from "@/data/schedule";
import type { ExtraCopy } from "@/i18n/extra";

type TopBarProps = {
  intlLocale: string;
  copy: ExtraCopy["topBar"];
};

const WEEKDAYS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const LIST_ORDER = [1, 2, 3, 4, 5, 6, 0];

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function parisParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SCHEDULE_TIMEZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    day: WEEKDAYS[value("weekday")] ?? 0,
    minutes: Number(value("hour")) * 60 + Number(value("minute")),
  };
}

function dayName(index: number, locale: string): string {
  return new Intl.DateTimeFormat(locale, { weekday: "long" }).format(new Date(2026, 0, 4 + index));
}

function formatTime(date: Date, locale: string, timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone }).format(date);
}

const TICK_MS = 30_000;

function subscribeToClock(onChange: () => void): () => void {
  const id = window.setInterval(onChange, TICK_MS);
  return () => window.clearInterval(id);
}

function currentTick(): number {
  return Math.floor(Date.now() / TICK_MS);
}

export default function TopBar({ intlLocale, copy }: TopBarProps) {
  const tick = useSyncExternalStore(subscribeToClock, currentTick, () => null);
  const now = tick === null ? null : new Date(tick * TICK_MS);
  const [zone, setZone] = useState<"paris" | "local">("paris");
  const [showHours, setShowHours] = useState(false);

  if (!now) {
    return <div className="fixed inset-x-0 top-0 z-50 h-9 bg-[#0c0c4f]" aria-hidden />;
  }

  const paris = parisParts(now);
  const todayHours = SCHEDULE[paris.day];
  const isOpen =
    todayHours !== null &&
    paris.minutes >= toMinutes(todayHours[0]) &&
    paris.minutes < toMinutes(todayHours[1]);

  let statusText: string;
  if (isOpen && todayHours) {
    statusText = `${copy.openNow} · ${copy.closesAt.replace("{time}", todayHours[1])}`;
  } else {
    statusText = copy.closedNow;
    for (let i = 0; i < 7; i++) {
      const day = (paris.day + i) % 7;
      const hours = SCHEDULE[day];
      if (!hours) continue;
      if (i === 0 && paris.minutes >= toMinutes(hours[0])) continue;
      const when = i === 0 ? copy.today : i === 1 ? copy.tomorrow : dayName(day, intlLocale);
      statusText += ` · ${copy.opensAt.replace("{day}", when).replace("{time}", hours[0])}`;
      break;
    }
  }

  const timeText =
    zone === "paris" ? formatTime(now, intlLocale, SCHEDULE_TIMEZONE) : formatTime(now, intlLocale);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-9 bg-[#0c0c4f] text-xs text-white">
      <div className="relative mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-6">
        <p className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className={`h-2 w-2 shrink-0 rounded-full ${isOpen ? "bg-emerald-400" : "bg-slate-400"}`}
          />
          <span className="truncate">{statusText}</span>
        </p>

        <div className="flex shrink-0 items-center gap-3">
          <div role="group" aria-label={copy.timeLabel} className="hidden rounded-md bg-white/10 p-0.5 sm:flex">
            {(["paris", "local"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={zone === key}
                onClick={() => setZone(key)}
                className={`rounded px-2 py-0.5 ${
                  zone === key ? "bg-white font-semibold text-[#0c0c4f]" : "text-white/80 hover:text-white"
                }`}
              >
                {key === "paris" ? copy.paris : copy.local}
              </button>
            ))}
          </div>

          <span className="hidden font-semibold tabular-nums sm:inline">{timeText}</span>

          <div className="relative">
            <button
              type="button"
              aria-expanded={showHours}
              onClick={() => setShowHours(!showHours)}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/10 px-2.5 py-0.5 font-semibold text-white transition hover:bg-white/20"
            >
              {copy.hours}
              <span aria-hidden className={`text-[10px] transition-transform ${showHours ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>
            {showHours && (
              <ul className="absolute right-0 top-full z-50 mt-2 w-56 space-y-1 rounded-lg bg-white p-3 text-slate-800 shadow-lg">
                {LIST_ORDER.map((day) => {
                  const hours = SCHEDULE[day];
                  return (
                    <li key={day} className="flex justify-between gap-4">
                      <span className="capitalize">{dayName(day, intlLocale)}</span>
                      <span className="tabular-nums">{hours ? `${hours[0]} – ${hours[1]}` : copy.dayOff}</span>
                    </li>
                  );
                })}
                <li className="pt-2 text-[11px] text-slate-500">{copy.timeZoneNote}</li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
