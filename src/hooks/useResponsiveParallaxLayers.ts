"use client";

import { useEffect, useRef, type RefCallback } from "react";
import { useParallaxLayers } from "./useParallaxLayers";

type ParallaxLayersOptions = {
  strength?: number;
  floatStrength?: number;
};

type FadeInOptions = {
  threshold?: number;
  duration?: number;
  containerDelay?: number;
  floatingDelay?: number;
};

type Options = {
  parallax?: ParallaxLayersOptions;
  fadeIn?: FadeInOptions;
};

/**
 * Responsive parallax layers hook that uses parallax on 2xl+ screens
 * and fade-in animation on smaller screens
 */
export function useResponsiveParallaxLayers(opts: Options = {}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const floatingRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const { parallax = {}, fadeIn = {} } = opts;
  const {
    threshold = 0.2,
    duration = 800,
    containerDelay = 0,
    floatingDelay = 200,
  } = fadeIn;

  // Map simple parallax options to useParallaxLayers format
  const parallaxOptions = {
    container: {
      strength: parallax.strength,
    },
    floating: {
      strength: parallax.floatStrength,
    },
  };

  // Always use parallax hooks
  const parallaxHooks = useParallaxLayers(parallaxOptions);

  // Fade-in animation for smaller screens (< 2xl)
  useEffect(() => {
    const container = containerRef.current;
    const floating = floatingRef.current;

    if (!container) return;

    const mediaQuery = window.matchMedia("(max-width: 1535px)");

    const applyFadeIn = () => {
      if (mediaQuery.matches) {
        // Apply fade-in on smaller screens
        container.style.opacity = "0";
        container.style.transform = "translateY(30px)";
        container.style.transition = `opacity ${duration}ms ease-out ${containerDelay}ms, transform ${duration}ms ease-out ${containerDelay}ms`;

        if (floating) {
          floating.style.opacity = "0";
          floating.style.transform = "translateY(30px)";
          floating.style.transition = `opacity ${duration}ms ease-out ${floatingDelay}ms, transform ${duration}ms ease-out ${floatingDelay}ms`;
        }

        if (observerRef.current) {
          observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                container.style.opacity = "1";
                container.style.transform = "translateY(0)";

                if (floating) {
                  floating.style.opacity = "1";
                  floating.style.transform = "translateY(0)";
                }

                observerRef.current?.disconnect();
              }
            });
          },
          { threshold }
        );

        observerRef.current.observe(container);
      } else {
        // Remove fade-in on larger screens
        container.style.opacity = "";
        container.style.transition = "";
        if (floating) {
          floating.style.opacity = "";
          floating.style.transition = "";
        }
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
  }, [threshold, duration, containerDelay, floatingDelay]);

  const container: RefCallback<HTMLElement> = (node) => {
    containerRef.current = node;
    // Only pass to parallax hook on 2xl+ screens
    if (node && window.innerWidth >= 1536 && parallaxHooks.container) {
      parallaxHooks.container(node);
    }
  };

  const floating: RefCallback<HTMLElement> = (node) => {
    floatingRef.current = node;
    // Only pass to parallax hook on 2xl+ screens
    if (node && window.innerWidth >= 1536 && parallaxHooks.floating) {
      parallaxHooks.floating(node);
    }
  };

  return { container, floating };
}
