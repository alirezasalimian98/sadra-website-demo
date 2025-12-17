"use client";

import type { RefCallback } from "react";
import { useEffect, useRef } from "react";

export type Options = {
  from?: number; // start lower (px)
  startAtVH?: number; // 0..1
  endAtVH?: number; // 0..1
  ease?: number; // 0..1 (lower = slower + smoother)
  rootMargin?: string;
};

export function useParallaxEnterStop(opts: Options = {}) {
  const {
    from = 320,
    startAtVH = 0.98,
    endAtVH = 0.45,
    ease = 0.08,
    rootMargin = "400px 0px 400px 0px",
  } = opts;

  const elRef = useRef<HTMLElement | null>(null);

  const rafScrollRef = useRef<number>(0);
  const rafLoopRef = useRef<number>(0);
  const activeRef = useRef(false);

  const targetRef = useRef<number>(from);
  const currentRef = useRef<number>(from);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const computeTarget = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      const startY = vh * startAtVH;
      const endY = vh * endAtVH;

      const t = (startY - rect.top) / (startY - endY);
      const p = clamp01(t);

      // from -> 0, never negative
      targetRef.current = Math.max(0, (1 - p) * from);
    };

    const apply = () => {
      el.style.transform = `translate3d(0, ${currentRef.current}px, 0)`;
    };

    const tick = () => {
      const current = currentRef.current;
      const target = targetRef.current;

      const next = current + (target - current) * ease;
      currentRef.current = next;

      apply();

      // continue while active and not settled
      if (activeRef.current && Math.abs(target - next) > 0.2) {
        rafLoopRef.current = window.requestAnimationFrame(tick);
      } else {
        rafLoopRef.current = 0;
      }
    };

    const startLoop = () => {
      if (rafLoopRef.current) return;
      rafLoopRef.current = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!activeRef.current) return;
      if (rafScrollRef.current) return;

      rafScrollRef.current = window.requestAnimationFrame(() => {
        rafScrollRef.current = 0;
        computeTarget();
        startLoop();
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        activeRef.current = !!entries[0]?.isIntersecting;

        if (activeRef.current) {
          computeTarget();
          startLoop();
          window.addEventListener("scroll", onScroll, { passive: true });
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      },
      { root: null, rootMargin, threshold: 0 },
    );

    el.style.willChange = "transform";

    // init
    currentRef.current = from;
    targetRef.current = from;
    apply();

    io.observe(el);
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (rafScrollRef.current)
        window.cancelAnimationFrame(rafScrollRef.current);
      if (rafLoopRef.current) window.cancelAnimationFrame(rafLoopRef.current);

      rafScrollRef.current = 0;
      rafLoopRef.current = 0;

      el.style.willChange = "";
      el.style.transform = "";
    };
  }, [from, startAtVH, endAtVH, ease, rootMargin]);

  const ref: RefCallback<HTMLElement> = (node) => {
    elRef.current = node;
  };

  return { ref };
}
