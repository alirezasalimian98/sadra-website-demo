"use client";

import type { RefCallback } from "react";
import { useEffect, useRef } from "react";

type Axis = "y" | "x";

type Options = {
  axis?: Axis; // default "y"
  strength?: number; // default 80 (total travel). Actual => -40..+40
  maxOffset?: number; // default 60 (hard cap in px)
  target?: "self" | "firstChild"; // default "firstChild"
};

export function useParallaxScroll(opts: Options = {}) {
  const {
    axis = "y",
    strength = 80,
    maxOffset = 60,
    target = "firstChild",
  } = opts;

  const rootRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targetEl =
      target === "firstChild"
        ? ((root.firstElementChild as HTMLElement | null) ?? root)
        : root;

    const clamp = (v: number, min: number, max: number) =>
      Math.max(min, Math.min(max, v));

    const update = () => {
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;

      // 0..1 while passing viewport
      const total = rect.height + vh;
      const progress01 = (vh - rect.top) / total;
      const p = clamp(progress01, 0, 1);

      // centered parallax => [-strength/2 .. +strength/2]
      const rawOffset = (p - 0.5) * strength;
      const offset = clamp(rawOffset, -maxOffset, maxOffset);

      targetEl.style.transform =
        axis === "y"
          ? `translate3d(0, ${offset}px, 0)`
          : `translate3d(${offset}px, 0, 0)`;
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        update();
      });
    };

    targetEl.style.willChange = "transform";
    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;

      targetEl.style.willChange = "";
      targetEl.style.transform = "";
    };
  }, [axis, strength, maxOffset, target]);

  const ref: RefCallback<HTMLElement> = (node) => {
    rootRef.current = node;
  };

  return { ref };
}
