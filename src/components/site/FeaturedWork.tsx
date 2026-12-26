"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Project } from "@/content/data";
import { FeaturedCard, ProjectMedia } from "./ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Pinned "Featured work" (desktop): the panel pins while you scroll. Project names on the left roll up and
 * the active one lights up; the matching project preview swaps on the right. Below lg, or with reduced
 * motion, it falls back to a plain card grid.
 */
export function FeaturedWork({ projects }: { projects: Project[] }) {
  const panel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const root = panel.current!;
        const names = gsap.utils.toArray<HTMLElement>("[data-fw-name]", root);
        const slides = gsap.utils.toArray<HTMLElement>("[data-fw-slide]", root);
        const list = root.querySelector<HTMLElement>("[data-fw-list]")!;
        const count = root.querySelector<HTMLElement>("[data-fw-count]")!;
        const n = slides.length;
        let current = -1;

        const go = (i: number) => {
          const first = current < 0;
          const dir = i > current ? 1 : -1;
          const prev = current;
          current = i;
          const t = first ? 0 : 1;
          gsap.to(list, { y: -i * names[0].offsetHeight, duration: 0.8 * t, ease: "power3.out", overwrite: true });
          names.forEach((el, k) => {
            const d = Math.abs(k - i);
            gsap.to(el, {
              opacity: d === 0 ? 1 : Math.max(0.12, 0.42 - d * 0.14),
              x: d === 0 ? 20 : 0,
              filter: `blur(${d === 0 ? 0 : Math.min(d * 1.5, 4)}px)`,
              duration: 0.6 * t,
              overwrite: true,
            });
          });
          slides.forEach((el, k) => {
            if (k === i) {
              gsap.set(el, { visibility: "visible" });
              gsap.fromTo(
                el,
                { yPercent: first ? 0 : dir * 16, opacity: first ? 1 : 0, scale: first ? 1 : 0.96 },
                { yPercent: 0, opacity: 1, scale: 1, duration: 0.9 * t, ease: "power3.out", overwrite: true },
              );
            } else if (k === prev) {
              gsap.to(el, { yPercent: -dir * 16, opacity: 0, scale: 0.96, duration: 0.5, ease: "power3.in", overwrite: true, onComplete: () => gsap.set(el, { visibility: "hidden" }) });
            } else {
              gsap.set(el, { opacity: 0, visibility: "hidden" });
            }
          });
          count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
        };

        go(0);
        ScrollTrigger.create({
          trigger: root,
          start: "top 88px",
          end: () => `+=${(n - 1) * window.innerHeight * 0.7}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(n - 1, Math.floor(self.progress * n));
            if (i !== current) go(i);
          },
        });
      });
    },
    { scope: panel },
  );

  return (
    <>
      <div
        ref={panel}
        className="fw-pinned relative hidden h-[calc(100svh-104px)] min-h-[520px] overflow-hidden rounded-3xl bg-[#0e1116] text-[#f2efe8] lg:block"
      >
        <span className="absolute left-8 top-7 z-10 font-mono text-[13px] tracking-wide text-[#ff7a45]">FEATURED WORK</span>
        <span data-fw-count className="absolute bottom-7 left-8 z-10 font-mono text-[13px] text-[#f2efe8]/60">
          01 / {String(projects.length).padStart(2, "0")}
        </span>
        <div className="grid h-full grid-cols-2">
          <div className="relative [mask-image:linear-gradient(transparent,#000_28%,#000_72%,transparent)]">
            <ul data-fw-list className="absolute inset-x-0 top-[calc(50%-var(--row)/2)] pl-8" style={{ "--row": "5.5rem" } as CSSProperties}>
              {projects.map((p) => (
                <li key={p.slug} data-fw-name className="flex h-[var(--row)] items-center">
                  <Link href={`/projects/${p.slug}`} className="font-serif text-6xl leading-none xl:text-7xl">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative p-8 pl-0">
            <div className="relative h-full">
              {projects.map((p, i) => (
                <div key={p.slug} data-fw-slide className={`absolute inset-0 flex flex-col justify-center gap-4 ${i ? "invisible opacity-0" : ""}`}>
                  <Link
                    href={`/projects/${p.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group relative block aspect-[4/3] max-h-[74%] w-full overflow-hidden rounded-xl border border-white/10"
                  >
                    <ProjectMedia project={p} index={i} />
                    <span className="absolute left-4 top-4 rounded-full bg-[#f2efe8]/90 px-3 py-1 font-mono text-[12px] text-[#0e1116]">
                      {String(i + 1).padStart(2, "0")} / {p.category}
                    </span>
                  </Link>
                  <div className="flex items-start justify-between gap-6">
                    <p className="max-w-md text-[15px] leading-relaxed text-[#f2efe8]/70">{p.summary}</p>
                    <Link href={`/projects/${p.slug}`} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#ff5a1f] px-5 font-medium text-[#0e1116]">
                      View ↗
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fw-grid grid gap-x-10 gap-y-14 md:grid-cols-2 lg:hidden">
        {projects.map((p, i) => (
          <FeaturedCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
