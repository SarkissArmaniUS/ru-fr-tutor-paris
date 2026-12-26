"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ParallaxLayerProps = {
  speed: number;
  maxShift?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export default function ParallaxLayer({ speed, maxShift = 0.2, className, style, children }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = parent.getBoundingClientRect();
      const limit = height * maxShift;
      const shift = Math.max(-limit, Math.min(limit, -top * speed));
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [speed, maxShift]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
