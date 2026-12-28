"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Scroll-linked text reveal: the paragraph starts dimmed and lights up letter by letter as you scroll
 * through it (scrubbed, so it follows your scroll in both directions). Use by="words" for a calmer reveal.
 * Reduced motion: the text is simply shown in full.
 */
export function TextReveal({
  children,
  className,
  by = "chars",
}: {
  children: string;
  className?: string;
  by?: "chars" | "words";
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current!;
        const split = SplitText.create(el, { type: by === "chars" ? "words,chars" : "words" });
        const parts = by === "chars" ? split.chars : split.words;
        const n = parts.length;
        gsap.fromTo(
          parts,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 1 / n,
            duration: 6 / n,
            scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: 0.4 },
          },
        );
        return () => split.revert();
      });
    },
    { scope: ref, dependencies: [by] },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
