"use client";

import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import type { BookingCopy } from "@/i18n/extra";

type FormatKey = "trial" | "lesson" | "package";

type BookingButtonProps = {
  label: string;
  preselect: FormatKey;
  copy: BookingCopy;
  email: string;
  className?: string;
};

const levels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

export default function BookingButton({ label, preselect, copy, email, className }: BookingButtonProps) {
  const [open, setOpen] = useState(false);

  const formatLabels: Record<FormatKey, string> = {
    trial: copy.formatTrial,
    lesson: copy.formatLesson,
    package: copy.formatPackage,
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const format = get("format") as FormatKey;

    const body = [
      copy.bodyIntro,
      "",
      `${copy.format}: ${formatLabels[format] ?? copy.formatLesson}`,
      `${copy.level}: ${get("level")}`,
      `${copy.mode}: ${get("mode") === "online" ? copy.modeOnline : copy.modeOnsite}`,
      `${copy.slot}: ${get("slot")}`,
      `${copy.name}: ${get("name")}`,
      `${copy.email}: ${get("email")}`,
      `${copy.notes}: ${get("notes")}`,
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
    setOpen(false);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>

      {open && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0c4f]/40 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="flex max-h-[92vh] w-full max-w-xl flex-col rounded-2xl bg-white p-6 text-slate-900 shadow-xl sm:p-8">
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-[#0c0c4f]">{copy.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{copy.intro}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.close}
                className="rounded-lg border border-slate-200 px-3 py-1 text-slate-700 hover:bg-slate-50"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  {copy.format}
                  <select name="format" defaultValue={preselect} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                    <option value="trial">{copy.formatTrial}</option>
                    <option value="lesson">{copy.formatLesson}</option>
                    <option value="package">{copy.formatPackage}</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  {copy.level}
                  <select name="level" defaultValue="B1" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                    {levels.map((code) => (
                      <option key={code} value={code}>{code}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  {copy.mode}
                  <select name="mode" defaultValue="onsite" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                    <option value="onsite">{copy.modeOnsite}</option>
                    <option value="online">{copy.modeOnline}</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  {copy.slot}
                  <input
                    name="slot"
                    type="text"
                    placeholder={copy.slotPlaceholder}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  {copy.name}
                  <input name="name" type="text" required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  {copy.email}
                  <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                {copy.notes}
                <textarea
                  name="notes"
                  rows={3}
                  placeholder={copy.notesPlaceholder}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </label>
              </div>

              <div className="mt-4 flex shrink-0 items-center justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copy.cancel}
                </button>
                <button type="submit" className="rounded-lg bg-[#0c0c4f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1a1a70]">
                  {copy.submit}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
