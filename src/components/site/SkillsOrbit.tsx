"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { animate } from "animejs";
import { skillGroups } from "@/content/data";

/** Ring radius as % of the orbit box. Level 5 = inner ring (daily drivers), 4 = middle, 3 and below = outer (growing). */
const RING_R = [22, 34, 45] as const;
const RING_SECONDS = [38, 54, 76] as const;
const RING_DIR = [1, -1, 1] as const;
const ringFor = (level: number) => (level >= 5 ? 0 : level === 4 ? 1 : 2);
const short = (name: string) => name.split(/[ (]/)[0];

/**
 * Skills as an orbit. The category list on the left (Motion: shared-layout dot, enter/exit), the rings on the
 * right (anime.js: three rings turning at different speeds). Hover or focus a skill to pause the orbit and
 * read it; hover or focus a category to switch the whole orbit.
 */
export function SkillsOrbit() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hot, setHot] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const anims = useRef<{ pause: () => unknown; play: () => unknown }[]>([]);
  const group = skillGroups[active];

  // Spread each ring's skills evenly around it.
  const nodes = useMemo(() => {
    const byRing: string[][] = [[], [], []];
    group.skills.forEach((s) => byRing[ringFor(s.level)].push(s.name));
    return group.skills.map((s) => {
      const ring = ringFor(s.level);
      const list = byRing[ring];
      const base = (360 / list.length) * list.indexOf(s.name) + ring * 47 - 90;
      return { ...s, ring, base };
    });
  }, [group]);

  const place = (el: HTMLElement, ring: number, base: number, turn: number) => {
    const a = ((base + turn) * Math.PI) / 180;
    el.style.left = `${50 + Math.cos(a) * RING_R[ring]}%`;
    el.style.top = `${50 + Math.sin(a) * RING_R[ring]}%`;
  };

  useEffect(() => {
    const root = box.current;
    if (!root || reduce) return;
    const turns = { r0: 0, r1: 0, r2: 0 };
    const render = () => {
      root.querySelectorAll<HTMLElement>("[data-node]").forEach((el) => {
        const ring = Number(el.dataset.ring);
        const turn = turns[`r${ring}` as "r0" | "r1" | "r2"];
        place(el, ring, Number(el.dataset.base), turn);
      });
    };
    anims.current = [0, 1, 2].map((i) =>
      animate(turns, { [`r${i}`]: 360 * RING_DIR[i], duration: RING_SECONDS[i] * 1000, ease: "linear", loop: true, onUpdate: render }),
    );
    return () => {
      anims.current.forEach((a) => (a as unknown as { revert?: () => void }).revert?.());
      anims.current = [];
    };
  }, [active, reduce]);

  const pause = () => anims.current.forEach((a) => a.pause());
  const play = () => anims.current.forEach((a) => a.play());
  const hotSkill = nodes.find((n) => n.name === hot);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
      <div>
        <ul className="flex flex-col" aria-label="Skill categories">
          {skillGroups.map((g, i) => (
            <li key={g.name}>
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-pressed={i === active}
                className={`relative flex min-h-16 w-full items-center gap-4 text-left font-serif text-5xl leading-none transition-opacity duration-300 sm:text-6xl ${i === active ? "opacity-100" : "opacity-35 hover:opacity-70"}`}
              >
                <span className="relative flex w-4 justify-center">
                  {i === active && (
                    <motion.span layoutId="skill-dot" className="size-3 rounded-full bg-signal" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                </span>
                {g.name}
                <span className="pt-2 font-mono text-[13px] text-muted">{String(g.skills.length).padStart(2, "0")}</span>
              </button>
            </li>
          ))}
        </ul>

        <AnimatePresence mode="wait">
          <motion.ul
            key={group.name}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid max-w-md gap-1"
          >
            {group.skills.map((s) => (
              <li
                key={s.name}
                onMouseEnter={() => setHot(s.name)}
                onMouseLeave={() => setHot(null)}
                className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-[15px] transition-colors ${hot === s.name ? "bg-signal/15" : ""}`}
              >
                <span>{s.name}</span>
                <span role="img" aria-label={`${s.level} out of 5`} className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((d) => (
                    <i key={d} className={`size-1.5 rounded-full ${d <= s.level ? "bg-signal" : "bg-line"}`} />
                  ))}
                </span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      <div
        className="glass glass--frost glass--static mx-auto aspect-square w-full max-w-[560px]"
        onMouseEnter={pause}
        onMouseLeave={() => {
          play();
          setHot(null);
        }}
      >
        <div ref={box} className="relative h-full w-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="50" cy="50" r={RING_R[2]} fill="none" className="stroke-muted/40" strokeWidth="0.25" />
            <circle cx="50" cy="50" r={RING_R[1]} fill="none" className="stroke-muted/40" strokeWidth="0.25" />
            <circle cx="50" cy="50" r={RING_R[0]} fill="none" className="stroke-muted/60" strokeWidth="0.3" strokeDasharray="0.4 1.4" strokeLinecap="round" />
            <circle cx="50" cy="50" r="12" className="fill-signal/15" />
          </svg>

          <div className="pointer-events-none absolute left-1/2 top-1/2 flex w-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={hotSkill?.name ?? group.name}
                initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="font-serif text-[clamp(14px,3.4vw,24px)] leading-tight">{hotSkill?.name ?? group.name}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">{hotSkill ? `${hotSkill.level}/5` : `${group.skills.length} skills`}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {nodes.map((n) => {
              const a = (n.base * Math.PI) / 180;
              const on = hot === n.name;
              return (
                <motion.button
                  key={`${group.name}-${n.name}`}
                  type="button"
                  data-node
                  data-ring={n.ring}
                  data-base={n.base}
                  aria-label={`${n.name}, ${n.level} out of 5`}
                  onMouseEnter={() => setHot(n.name)}
                  onFocus={() => {
                    setHot(n.name);
                    pause();
                  }}
                  onBlur={() => {
                    setHot(null);
                    play();
                  }}
                  initial={reduce ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: on ? 1.12 : 1, opacity: 1 }}
                  exit={reduce ? undefined : { scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  style={{ left: `${50 + Math.cos(a) * RING_R[n.ring]}%`, top: `${50 + Math.sin(a) * RING_R[n.ring]}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[12px] shadow-[0_6px_18px_-8px_var(--glass-shadow)] backdrop-blur ${on ? "bg-signal text-on-signal" : "bg-paper/75 text-ink"}`}
                >
                  {short(n.name)}
                </motion.button>
              );
            })}
          </AnimatePresence>

          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-mono text-[11px] text-muted">
            inner = daily driver · middle = confident · outer = growing
          </p>
        </div>
      </div>
    </div>
  );
}
