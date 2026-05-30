/* ============================================================
   INNER WAKE — useReveal
   Intersection Observer hook for scroll-triggered reveal animations
   ============================================================ */
import { useEffect, useRef } from "react";

export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // Stagger children with .reveal class
            const children = entry.target.querySelectorAll(".reveal");
            children.forEach((child, i) => {
              setTimeout(() => {
                child.classList.add("visible");
              }, i * 80);
            });
            // Also reveal the element itself if it has the class
            if (entry.target.classList.contains("reveal")) {
              entry.target.classList.add("visible");
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

export function useRevealAll() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
