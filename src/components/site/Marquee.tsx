"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const words = ["FULL-STACK", "NEXT.JS", "NODE.JS", "POSTGRES", "GSAP", "TYPESCRIPT", "SVG"];

export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const row = words.map((w) => `${w} — `).join("");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
        // Scroll velocity speeds the band up, then it eases back to normal.
        ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 7);
            gsap.to(loop, { timeScale: boost, duration: 0.15, overwrite: true });
            gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.15, overwrite: "auto" });
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="overflow-hidden bg-signal py-5 font-display text-lg font-medium text-on-signal sm:text-[22px]"
      aria-hidden="true"
    >
      <div ref={track} className="flex w-max whitespace-nowrap">
        <span>{row}</span>
        <span>{row}</span>
      </div>
    </div>
  );
}
