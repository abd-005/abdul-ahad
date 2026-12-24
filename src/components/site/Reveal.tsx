"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll-triggered entrance. Marks inside the wrapper:
 *  [data-item]  staggered fade-up (if none, the whole block fades up)
 *  [data-bar]   skill bar fills from the left
 *  [data-line]  timeline line draws top to bottom
 */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = { trigger: el, start: "top 85%", once: true };
        const items = el.querySelectorAll("[data-item]");
        if (items.length) {
          gsap.from(items, { opacity: 0, y: 48, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: trigger });
        } else {
          gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: "power3.out", scrollTrigger: trigger });
        }
        const bars = el.querySelectorAll("[data-bar]");
        if (bars.length) {
          gsap.from(bars, { scaleX: 0, transformOrigin: "0 50%", duration: 1.1, stagger: 0.04, ease: "power3.out", scrollTrigger: trigger });
        }
        const lines = el.querySelectorAll("[data-line]");
        if (lines.length) {
          gsap.from(lines, { scaleY: 0, transformOrigin: "50% 0", duration: 1.4, ease: "power2.inOut", scrollTrigger: trigger });
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
