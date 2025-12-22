"use client";

import { useEffect, useRef, type RefCallback } from "react";
import { useParallaxScroll } from "./useParallaxScroll";

type ParallaxOptions = {
  axis?: "y" | "x";
  strength?: number;
  maxOffset?: number;
  target?: "self" | "firstChild";
};

type FadeInOptions = {
  threshold?: number;
  duration?: number;
  delay?: number;
};

type Options = {
  parallax?: ParallaxOptions;
  fadeIn?: FadeInOptions;
};

/**
 * Responsive animation hook that uses parallax on 2xl+ screens
 * and fade-in animation on smaller screens
 */
export function useResponsiveAnimation(opts: Options = {}) {
  const elementRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const { parallax = {}, fadeIn = {} } = opts;
  const { threshold = 0.2, duration = 800, delay = 0 } = fadeIn;

  // Always use parallax hook - it will be active on 2xl+
  const parallaxHook = useParallaxScroll(parallax);

  // Fade-in animation for smaller screens (< 2xl)
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const mediaQuery = window.matchMedia("(max-width: 1535px)"); // Less than 2xl

    const applyFadeIn = () => {
      if (mediaQuery.matches) {
        // Apply fade-in on smaller screens
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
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
        // Remove fade-in on larger screens (parallax will handle it)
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
  }, [threshold, duration, delay]);

  const ref: RefCallback<HTMLElement> = (node) => {
    elementRef.current = node;

    // Only pass to parallax hook on 2xl+ screens
    if (node && window.innerWidth >= 1536 && parallaxHook.ref) {
      parallaxHook.ref(node);
    }
  };

  return { ref };
}
