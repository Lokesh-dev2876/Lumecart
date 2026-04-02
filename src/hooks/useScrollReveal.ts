import { useEffect, useRef } from "react";

/**
 * useScrollReveal
 * Observes all `.reveal` children inside the returned ref container.
 * Adds `.visible` when they enter the viewport, then unobserves them
 * so the observer doesn't do unnecessary work after animation completes.
 *
 * Performance notes:
 * - Single shared observer per component instance
 * - Uses rootMargin to trigger slightly before elements enter view — smoother feel
 * - Cleans up fully on unmount
 */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    // Already-visible elements (e.g. above the fold on first render)
    const revealAboveFold = () => {
      const elements = container.querySelectorAll<Element>(".reveal");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("visible");
        }
      });
    };
    revealAboveFold();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // free memory after reveal
          }
        });
      },
      {
        threshold: 0.08,
        // Trigger 60px before the element enters viewport → feels anticipatory
        rootMargin: "0px 0px -60px 0px",
      }
    );

    const elements = container.querySelectorAll<Element>(".reveal");
    elements.forEach((el) => {
      // Only observe elements not already made visible above
      if (!el.classList.contains("visible")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return ref;
}
