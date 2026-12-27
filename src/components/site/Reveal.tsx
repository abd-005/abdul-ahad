"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";
import { DIST, EASE, STAGGER, T } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrambleTextPlugin);

export type RevealVariant = "fade" | "timeline" | "scramble";

/**
 * Restrained by design (one gentle motion per section, never per paragraph):
 *  fade      the cards/blocks marked [data-item] fade up together; with no marks, the whole block does
 *  timeline  the block fades in and its [data-line] draws with the scroll
 *  scramble  Contact: cards scale in and the values decode with ScrambleText (unchanged)
 * [data-bar] skill bars fill in any variant, since the fill is the data.
 */
export function Reveal({
  children,
  className,
  variant = "fade",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const items = q("[data-item]");
      const once = { trigger: el, start: "top 82%", once: true };
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bars = q("[data-bar]");
        if (bars.length) {
          gsap.from(bars, { scaleX: 0, transformOrigin: "0 50%", duration: T.slow, stagger: STAGGER, delay: T.quick, ease: EASE, scrollTrigger: once });
        }

        if (variant === "scramble") {
          gsap.from(items, { opacity: 0, scale: 0.9, duration: 0.7, stagger: 0.12, ease: "power2.out", scrollTrigger: once });
          q("[data-scramble]").forEach((node, i) => {
            const text = node.textContent ?? "";
            gsap.to(node, {
              duration: 1.4, delay: 0.25 + i * 0.15, scrambleText: { text, chars: "01@#/<>_", speed: 0.6, revealDelay: 0.3 },
              scrollTrigger: once,
            });
          });
        } else if (variant === "timeline") {
          q("[data-line]").forEach((line) => {
            gsap.from(line, { scaleY: 0, transformOrigin: "50% 0", ease: "none", scrollTrigger: { trigger: line.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.6 } });
          });
          gsap.from(el, { opacity: 0, y: DIST, duration: T.slow, ease: EASE, scrollTrigger: once });
        } else if (items.length) {
          gsap.from(items, { opacity: 0, y: DIST, duration: T.slow, stagger: STAGGER, ease: EASE, scrollTrigger: once });
        } else {
          gsap.from(el, { opacity: 0, y: DIST, duration: T.slow, ease: EASE, scrollTrigger: once });
        }
      });
    },
    { scope: ref, dependencies: [variant] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
