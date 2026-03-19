/**
 * Scroll-triggered animations via IntersectionObserver.
 * CSS animations run off main thread — no JS animation library needed.
 */
import { useEffect, useRef, useState } from 'react';

/**
 * Returns true once the element enters the viewport.
 * Disconnects after first trigger (once: true behavior).
 */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || isInView) return;

    // Respect reduced motion — skip animation, show immediately
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: options.threshold ?? 0.15, rootMargin: options.rootMargin ?? '-40px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isInView, options.threshold, options.rootMargin]);

  return [ref, isInView];
}
