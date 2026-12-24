"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { DbStack } from "./DbStack";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".h-char", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.07 });
        gsap.from(".h-fade", { opacity: 0, y: 24, duration: 0.8, delay: 0.45, stagger: 0.1, ease: "power3.out" });

        gsap.from(".stack-lead", { drawSVG: "0%", duration: 0.9, delay: 0.6, stagger: 0.12, ease: "power2.out" });

        // Scroll "opens" the database stack: upper layers lift away from the bottom one.
        gsap.utils.toArray<SVGGElement>(".stack-layer").forEach((layer, i) => {
          gsap.to(layer, {
            y: i * -26,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="w-full px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-5">
          <p className="h-fade font-mono text-[13px] tracking-wide text-signal-ink">
            {site.title.toUpperCase()} · {site.location.split(",")[0].toUpperCase()}
          </p>
          <h1 className="font-display text-[clamp(3.5rem,11vw,12rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            <span className="sr-only">{site.name}</span>
            {site.name.toUpperCase().split(" ").map((word) => (
              <span key={word} aria-hidden="true" className="flex overflow-hidden pb-[0.08em]">
                {word.split("").map((c, i) => (
                  <span key={i} className="h-char inline-block">
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="h-fade font-serif text-4xl italic leading-tight sm:text-[44px]">
            Software that shows its work.
          </p>
          <p className="h-fade max-w-lg text-[17px] leading-relaxed text-muted">
            Full-stack engineer building products with clean data models and motion that earns its place.
          </p>
          <div className="h-fade flex flex-wrap items-center gap-3 pt-1">
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-bold"
            >
              View / download resume
            </a>
            <Link2 href="/projects">See the work</Link2>
          </div>
          <ul className="h-fade flex gap-3 pt-1" aria-label="Social links">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-ink/30 px-4 font-mono text-[13px] hover:border-ink"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <DbStack />
          <div className="absolute bottom-2 right-0 w-28 overflow-hidden rounded-2xl border-2 border-ink bg-paper sm:w-36">
            {/* Replace public/images/ahad.svg with your photo (ahad.jpg) when ready. */}
            <Image src="/images/ahad.svg" alt="Portrait of Abdul Ahad" width={288} height={360} priority className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Link2({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-6 font-medium">
      {children}
    </a>
  );
}
