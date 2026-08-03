"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lightweight IntersectionObserver hook.
 * Returns `[ref, inView]` — `inView` is true once the element enters the viewport.
 * Triggers once and disconnects.
 */
export function useInView(
  options?: IntersectionObserverInit
): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  // Content must remain visible even when IntersectionObserver is delayed or
  // suspended by a background tab, browser power saving, or embedded preview.
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, options]);

  return [ref, inView];
}

/**
 * Variable delay stagger helper.
 * Returns an animation style with the given base delay + item index offset.
 */
export function staggerStyle(
  inView: boolean,
  index: number,
  baseDelay = 200,
  step = 80
): React.CSSProperties {
  return {
    transitionDelay: `${baseDelay + index * step}ms`,
    transitionDuration: "700ms",
    transitionProperty: "opacity, transform",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
  };
}
