"use client";

import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { applyTheme, THEME_BG, type Theme } from "@/lib/theme";

const SIGNAL = "#ff5a1f";

function geometry() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const mobile = vw < 768;
  const base = Math.max(vw, vh);
  return { vw, vh, rx: base * 1.5, ry: base * (mobile ? 2.2 : 1.1), duration: mobile ? 1.8 : 1.6 };
}

/**
 * Orange cover with an SVG-mask ellipse that grows from the bottom, so the page is revealed in a rising arch.
 *  - plays on first load, on reload, and on every route change (keyed by pathname)
 *  - on theme switch: a circle of the NEW theme colour grows from the toggle, the theme swaps underneath, then the arch reveals
 */
function Cover() {
  const pathname = usePathname();
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const rect = useRef<SVGRectElement>(null);
  const ell = useRef<SVGEllipseElement>(null);
  const busy = useRef(false);
  const tl = useRef<gsap.core.Timeline | null>(null);

  function reveal(color: string, speed: number) {
    const g = geometry();
    svg.current!.setAttribute("viewBox", `0 0 ${g.vw} ${g.vh}`);
    rect.current!.setAttribute("fill", color);
    gsap.set(ell.current, { attr: { cx: g.vw / 2, cy: g.vh * 1.1, rx: 0, ry: 0 } });
    gsap.set(wrap.current, { display: "block", opacity: 1, pointerEvents: "auto", clipPath: "none" });
    busy.current = true;
    tl.current?.kill();
    tl.current = gsap
      .timeline({
        onComplete: () => {
          gsap.set(wrap.current, { display: "none", pointerEvents: "none" });
          busy.current = false;
        },
      })
      .to(ell.current, { attr: { rx: g.rx, ry: g.ry }, duration: g.duration * speed, ease: "power2.inOut" });
  }

  // Every page load and route change.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(wrap.current, { display: "none" });
      return;
    }
    reveal(SIGNAL, 1);
    return () => {
      tl.current?.kill();
    };
  }, [pathname]);

  // Theme switch.
  useEffect(() => {
    const onSwitch = (ev: Event) => {
      if (busy.current) return;
      const { next, x, y } = (ev as CustomEvent<{ next: Theme; x: number; y: number }>).detail;
      const max = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      busy.current = true;
      rect.current!.setAttribute("fill", THEME_BG[next]);
      gsap.set(ell.current, { attr: { rx: 0, ry: 0 } });
      gsap.set(wrap.current, { display: "block", opacity: 1, pointerEvents: "auto", clipPath: `circle(0px at ${x}px ${y}px)` });
      tl.current?.kill();
      tl.current = gsap
        .timeline()
        .to(wrap.current, { clipPath: `circle(${max}px at ${x}px ${y}px)`, duration: 0.75, ease: "power3.in" })
        .call(() => {
          applyTheme(next);
          reveal(THEME_BG[next], 0.7);
        });
    };
    window.addEventListener("themeswitch", onSwitch);
    return () => window.removeEventListener("themeswitch", onSwitch);
  }, []);

  return (
    <div ref={wrap} id="page-reveal" aria-hidden="true" className="fixed inset-0 z-[100]">
      <svg ref={svg} width="100%" height="100%" preserveAspectRatio="none" className="block h-svh w-screen">
        <defs>
          <mask id="page-reveal-mask">
            <rect width="100%" height="100%" fill="white" />
            <ellipse ref={ell} rx="0" ry="0" fill="black" />
          </mask>
        </defs>
        <rect ref={rect} width="100%" height="100%" fill={SIGNAL} mask="url(#page-reveal-mask)" />
      </svg>
      <noscript>
        <style>{"#page-reveal{display:none}"}</style>
      </noscript>
    </div>
  );
}

export function PageReveal() {
  return (
    <Suspense fallback={null}>
      <Cover />
    </Suspense>
  );
}
