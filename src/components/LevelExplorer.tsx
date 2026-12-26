"use client";

import { useState } from "react";
import type { ExtraCopy, LevelCode } from "@/i18n/extra";

type LevelItem = { code: string; name: string; text: string };

type LevelExplorerProps = {
  items: LevelItem[];
  copy: ExtraCopy["levelPreview"];
};

export default function LevelExplorer({ items, copy }: LevelExplorerProps) {
  const [active, setActive] = useState<LevelCode>("A1");
  const sample = copy.samples[active];

  return (
    <div>
      <p className="mb-8 text-sm text-slate-600">{copy.hint}</p>

      <ul className="grid gap-px overflow-hidden rounded-xl bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const code = item.code as LevelCode;
          const isActive = code === active;
          return (
            <li key={item.code}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(code)}
                className={`flex h-full w-full gap-4 p-6 text-left ${isActive ? "bg-slate-50 ring-2 ring-inset ring-[#7a0000]" : "bg-white hover:bg-slate-50"}`}
              >
                <span className="text-2xl font-bold text-[#7a0000]">{item.code}</span>
                <span>
                  <span className="block font-semibold text-[#0c0c4f]">{item.name}</span>
                  <span className="mt-1 block text-slate-600">{item.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-xl bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-[#0c0c4f]">{sample.sentence}</p>
          <p className="mt-2 text-sm text-slate-600">{sample.note}</p>
        </div>
        <a
          href="#contact"
          className="shrink-0 rounded-lg bg-[#a8432f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8f3626]"
        >
          {copy.cta}
        </a>
      </div>
    </div>
  );
}
