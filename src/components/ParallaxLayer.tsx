"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ParallaxLayerProps = {
  speed: number;
  maxShift?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

const EASE = 0.22;

export default function ParallaxLayer({ speed, maxShift = 0.2, className, style, children }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = 0;
    let current = 0;
    let frame = 0;

    const tick = () => {
      const diff = target - current;
      current = Math.abs(diff) < 0.1 ? target : current + diff * EASE;
      el.style.transform = `translate3d(0, ${current.toFixed(2)}px, 0)`;
      frame = current === target ? 0 : window.requestAnimationFrame(tick);
    };

    const measure = () => {
      const { top, height } = parent.getBoundingClientRect();
      const limit = height * maxShift;
      target = Math.max(-limit, Math.min(limit, -top * speed));
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [speed, maxShift]);

  return (
    <div ref={ref} className={className} style={{ ...style, willChange: "transform" }}>
      {children}
    </div>
  );
}
