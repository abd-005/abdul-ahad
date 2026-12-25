"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** One heading animation everywhere: words slide in from the left behind a mask. */

export function SectionHeading({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  const h2 = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = h2.current!;
      const st = { trigger: el, start: "top 92%", once: true };
      SplitText.create(el, {
        type: "words",
        mask: "words",
        onSplit: (self) =>
          gsap.from(self.words, { xPercent: -110, duration: 1, stagger: 0.1, ease: "power4.out", scrollTrigger: st }),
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
