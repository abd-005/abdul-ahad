"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin);

export type RevealVariant = "fade" | "lines" | "pop" | "timeline" | "clip" | "tilt" | "scramble";

/**
 * Every section gets its own entrance, so the page never feels like one effect on repeat.
 *  lines     About       SplitText line masks slide up, paragraphs glide in from the left
 *  pop       Skills      cards pop in from random positions, bars fill with a snap
 *  timeline  Experience  the line draws with the scroll, entries swing in from alternating sides
 *  clip      Projects    cards unwipe with clip-path while the image parallaxes inside
 *  tilt      Blog        cards flip up in 3D perspective
 *  scramble  Contact     values decode with ScrambleText
 * Marks: [data-item] [data-bar] [data-line] [data-split] [data-parallax] [data-scramble]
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
        // shared: bars fill (skills)
        const bars = q("[data-bar]");
        if (bars.length) {
          gsap.from(bars, { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, stagger: 0.05, delay: 0.3, ease: "expo.out", scrollTrigger: once });
        }

        if (variant === "lines") {
          q("[data-split]").forEach((node) => {
            SplitText.create(node, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, { yPercent: 105, duration: 1, stagger: 0.1, ease: "power4.out", scrollTrigger: { trigger: node, start: "top 88%", once: true } }),
            });
          });
          gsap.from(items, { opacity: 0, x: -48, duration: 0.9, stagger: 0.15, ease: "power3.out", scrollTrigger: once });
        } else if (variant === "pop") {
          gsap.from(items, {
            opacity: 0, scale: 0.86, y: 40, rotate: () => gsap.utils.random(-4, 4),
            duration: 0.9, ease: "back.out(1.5)", stagger: { each: 0.1, from: "random" }, scrollTrigger: once,
          });
        } else if (variant === "timeline") {
          q("[data-line]").forEach((line) => {
            gsap.from(line, { scaleY: 0, transformOrigin: "50% 0", ease: "none", scrollTrigger: { trigger: line.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.6 } });
          });
          items.forEach((item, i) => {
            gsap.from(item, { opacity: 0, x: i % 2 ? 70 : -70, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 88%", once: true } });
          });
        } else if (variant === "clip") {
          items.forEach((item) => {
            gsap.from(item, { clipPath: "inset(0 0 100% 0)", opacity: 0, duration: 1.2, ease: "power4.inOut", scrollTrigger: { trigger: item, start: "top 88%", once: true } });
          });
          q("[data-parallax]").forEach((img) => {
            gsap.fromTo(img, { scale: 1.25, yPercent: -6 }, { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
          });
        } else if (variant === "tilt") {
          gsap.set(el, { perspective: 900 });
          gsap.from(items, { opacity: 0, rotationX: -55, y: 60, transformOrigin: "50% 0", duration: 1.1, stagger: 0.18, ease: "power3.out", scrollTrigger: once });
        } else if (variant === "scramble") {
          gsap.from(items, { opacity: 0, scale: 0.9, duration: 0.7, stagger: 0.12, ease: "power2.out", scrollTrigger: once });
          q("[data-scramble]").forEach((node, i) => {
            const text = node.textContent ?? "";
            gsap.to(node, {
              duration: 1.4, delay: 0.25 + i * 0.15, scrambleText: { text, chars: "01@#/<>_", speed: 0.6, revealDelay: 0.3 },
              scrollTrigger: once,
            });
          });
        } else if (items.length) {
          gsap.from(items, { opacity: 0, y: 48, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: once });
        } else {
          gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: "power3.out", scrollTrigger: once });
        }

        // legacy marks used outside a variant
        const lines = q("[data-line]");
        if (lines.length && variant !== "timeline") {
          gsap.from(lines, { scaleY: 0, transformOrigin: "50% 0", duration: 1.4, ease: "power2.inOut", scrollTrigger: once });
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
