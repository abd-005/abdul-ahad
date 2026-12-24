"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function SectionHeading({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  const h2 = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      SplitText.create(h2.current!, {
        type: "words",
        mask: "words",
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.07,
            ease: "expo.out",
            scrollTrigger: { trigger: h2.current, start: "top 92%", once: true },
          }),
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
