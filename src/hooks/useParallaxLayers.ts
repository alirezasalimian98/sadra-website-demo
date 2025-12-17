"use client";

import type { RefCallback } from "react";
import { useEffect, useRef } from "react";

type Axis = "y" | "x";

type LayerOptions = {
  axis?: Axis;
  strength?: number;
  maxOffset?: number;
};

type Options = {
  rootMargin?: string;
  container?: LayerOptions;
  floating?: LayerOptions;
};

export function useParallaxLayers(opts: Options = {}) {
  // primitives only (stable)
  const rootMargin = opts.rootMargin ?? "200px 0px 200px 0px";

  const containerAxis: Axis = opts.container?.axis ?? "y";
  const containerStrength = opts.container?.strength ?? 50;
  const containerMaxOffset = opts.container?.maxOffset ?? 40;

  const floatingAxis: Axis = opts.floating?.axis ?? "y";
  const floatingStrength = opts.floating?.strength ?? 110;
  const floatingMaxOffset = opts.floating?.maxOffset ?? 80;

  const containerRef = useRef<HTMLElement | null>(null);
  const floatingRef = useRef<HTMLElement | null>(null);

  const rafRef = useRef<number>(0);
  const activeRef = useRef<boolean>(false);

  useEffect(() => {
    const containerEl = containerRef.current;
    const floatingEl = floatingRef.current;
    if (!containerEl || !floatingEl) return;

    const clamp = (v: number, min: number, max: number) =>
      Math.max(min, Math.min(max, v));

    const apply = (
      el: HTMLElement,
      p: number,
      axis: Axis,
      strength: number,
      maxOffset: number,
    ) => {
      const raw = (p - 0.5) * strength; // centered
      const offset = clamp(raw, -maxOffset, maxOffset);

      el.style.transform =
        axis === "x"
          ? `translate3d(${offset}px, 0, 0)`
          : `translate3d(0, ${offset}px, 0)`;
    };

    const update = () => {
      const rect = containerEl.getBoundingClientRect();
      const vh = window.innerHeight;

      const total = rect.height + vh;
      const progress01 = (vh - rect.top) / total;
      const p = clamp(progress01, 0, 1);

      apply(
        containerEl,
        p,
        containerAxis,
        containerStrength,
        containerMaxOffset,
      );
      apply(floatingEl, p, floatingAxis, floatingStrength, floatingMaxOffset);
    };

    const onScroll = () => {
      if (!activeRef.current) return;
      if (rafRef.current) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        update();
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        activeRef.current = !!entries[0]?.isIntersecting;

        if (activeRef.current) {
          update();
          window.addEventListener("scroll", onScroll, { passive: true });
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      },
      { root: null, rootMargin, threshold: 0 },
    );

    containerEl.style.willChange = "transform";
    floatingEl.style.willChange = "transform";

    io.observe(containerEl);
    update();
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;

      containerEl.style.willChange = "";
      containerEl.style.transform = "";

      floatingEl.style.willChange = "";
      floatingEl.style.transform = "";
    };
  }, [
    rootMargin,
    containerAxis,
    containerStrength,
    containerMaxOffset,
    floatingAxis,
    floatingStrength,
    floatingMaxOffset,
  ]);

  const container: RefCallback<HTMLElement> = (node) => {
    containerRef.current = node;
  };

  const floating: RefCallback<HTMLElement> = (node) => {
    floatingRef.current = node;
  };

  return { container, floating };
}
