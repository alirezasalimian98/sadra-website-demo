"use client";

import type { RefCallback } from "react";
import { useEffect, useRef, useState } from "react";

interface UseParallaxOptions {
  enabled?: boolean; // default: false
  strength?: number; // px range across viewport (recommended 40–120)
  axis?: "y" | "x"; // default: "y"
}

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;

  // ADD:
  parallax?: UseParallaxOptions;
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = "0px",
    triggerOnce = false, // Changed default to false so animations retrigger
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);
  const wasIntersectingRef = useRef(false);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Only trigger animation if it wasn't already intersecting
            // This ensures animation retriggers when re-entering viewport
            if (!wasIntersectingRef.current) {
              // Clear any pending timeout
              if (animationTimeoutRef.current) {
                clearTimeout(animationTimeoutRef.current);
              }

              // Remove animation class first to reset
              setIsVisible(false);

              // Use requestAnimationFrame to ensure the class is removed before re-adding
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  setIsVisible(true);
                });
              });
            }
            wasIntersectingRef.current = true;

            if (triggerOnce) {
              observer.unobserve(element);
            }
          } else {
            // When leaving viewport, reset state so animation can retrigger
            if (wasIntersectingRef.current) {
              setIsVisible(false);
              wasIntersectingRef.current = false;
            }
          }
        });
      },
      {
        threshold,
        rootMargin,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  const ref: RefCallback<HTMLElement> = (el) => {
    elementRef.current = el;
  };

  return { ref, isVisible };
}
