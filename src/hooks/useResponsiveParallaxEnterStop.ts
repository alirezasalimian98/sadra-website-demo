"use client";

import { useEffect, useRef, type RefCallback } from "react";
import { useParallaxEnterStop } from "./useParallaxEnterStop";

type ParallaxEnterStopOptions = {
  from?: number;
  ease?: number;
  startAtVH?: number;
  endAtVH?: number;
};

type FadeInOptions = {
  threshold?: number;
  duration?: number;
  delay?: number;
  startY?: number;
};

type Options = {
  parallax?: ParallaxEnterStopOptions;
  fadeIn?: FadeInOptions;
};

/**
 * Responsive parallax enter/stop hook that uses parallax on 2xl+ screens
 * and fade-in animation on smaller screens
 */
export function useResponsiveParallaxEnterStop(opts: Options = {}) {
  const elementRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const { parallax = {}, fadeIn = {} } = opts;
  const { threshold = 0.2, duration = 800, delay = 200, startY = 50 } = fadeIn;

  // Always use parallax hook
  const parallaxHook = useParallaxEnterStop(parallax);

  // Fade-in animation for smaller screens (< 2xl)
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const mediaQuery = window.matchMedia("(max-width: 1535px)");

    const applyFadeIn = () => {
      if (mediaQuery.matches) {
        // Apply fade-in on smaller screens
        element.style.opacity = "0";
        element.style.transform = `translateY(${startY}px)`;
        element.style.transition = `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`;

        if (observerRef.current) {
          observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
                observerRef.current?.disconnect();
              }
            });
          },
          { threshold }
        );

        observerRef.current.observe(element);
      } else {
        // Remove fade-in on larger screens
        element.style.opacity = "";
        element.style.transition = "";
        if (observerRef.current) {
          observerRef.current.disconnect();
        }
      }
    };

    applyFadeIn();
    mediaQuery.addEventListener("change", applyFadeIn);

    return () => {
      mediaQuery.removeEventListener("change", applyFadeIn);
      observerRef.current?.disconnect();
    };
  }, [threshold, duration, delay, startY]);

  const ref: RefCallback<HTMLElement> = (node) => {
    elementRef.current = node;
    // Only pass to parallax hook on 2xl+ screens
    if (node && window.innerWidth >= 1536 && parallaxHook.ref) {
      parallaxHook.ref(node);
    }
  };

  return { ref };
}

