"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin);

/** Each section heading enters differently: words rise, chars tumble, slide from the side, scramble decode. */
export type HeadingVariant = "words" | "chars" | "slide" | "rise" | "scramble";

export function SectionHeading({ index, title, kicker, variant = "words" }: { index: string; title: string; kicker?: string; variant?: HeadingVariant }) {
  const h2 = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = h2.current!;
      const st = { trigger: el, start: "top 92%", once: true };
      if (variant === "scramble") {
        gsap.to(el, { duration: 1.3, scrambleText: { text: title, chars: "upperCase", speed: 0.5, revealDelay: 0.2 }, scrollTrigger: st });
        return;
      }
      SplitText.create(el, {
        type: variant === "chars" ? "chars" : "words",
        mask: variant === "chars" ? "chars" : "words",
        onSplit: (self) => {
          const parts = variant === "chars" ? self.chars : self.words;
          if (variant === "chars") gsap.from(parts, { yPercent: 120, rotate: 12, duration: 0.8, stagger: { each: 0.03, from: "random" }, ease: "back.out(1.6)", scrollTrigger: st });
          else if (variant === "slide") gsap.from(parts, { xPercent: -110, duration: 1, stagger: 0.1, ease: "power4.out", scrollTrigger: st });
          else if (variant === "rise") gsap.from(parts, { yPercent: 130, skewY: 8, duration: 1.1, stagger: 0.09, ease: "power4.out", scrollTrigger: st });
          else gsap.from(parts, { yPercent: 110, duration: 0.9, stagger: 0.07, ease: "expo.out", scrollTrigger: st });
        },
      });
    });
  });

  return (
    <div className="mb-10 flex flex-col gap-2 border-b border-ink pb-4 sm:mb-14">
      <span className="font-mono text-[13px] tracking-wide text-signal-ink">
        {index} / {kicker ?? title.toUpperCase()}
      </span>
      <h2 ref={h2} className="font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">
        {title}
      </h2>
    </div>
  );
}
