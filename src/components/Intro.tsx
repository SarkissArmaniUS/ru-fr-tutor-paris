"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const KEY = "intro-seen";

function subscribeNothing(): () => void {
  return () => undefined;
}

function readSeen(): boolean {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

function markSeen(): void {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    return;
  }
}

type IntroProps = {
  siteName: string;
};

export default function Intro({ siteName }: IntroProps) {
  const seen = useSyncExternalStore(subscribeNothing, readSeen, () => true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (seen) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setDone(true);
    }, 1900);
    return () => window.clearTimeout(timer);
  }, [seen]);

  if (seen || done) return null;

  const words = siteName.split(" ");
  const last = words.pop();

  return (
    <div
      aria-hidden
      className="intro-overlay fixed inset-0 z-[70] flex items-center justify-center bg-[#0c0c4f] px-6 text-center text-white"
    >
      <p className="text-3xl font-bold tracking-tight sm:text-5xl">
        {words.join(" ")} <span className="text-[#f0a58f]">{last}</span>
      </p>
    </div>
  );
}
