"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { projects } from "@/content/data";
import { Section, SectionHeading } from "./ui";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const sql = `SELECT p.slug, p.title,
       array_agg(t.name ORDER BY t.name) AS stack
FROM   projects p
JOIN   project_technology pt ON pt.project_id = p.id
JOIN   technologies t        ON t.id = pt.technology_id
GROUP  BY p.id
ORDER  BY p.position;`;

const boxes = [
  { x: 10, y: 20, w: 160, name: "projects", cols: ["id PK", "slug", "title", "cover_asset_id FK"] },
  { x: 220, y: 20, w: 170, name: "project_technology", cols: ["project_id PK,FK", "technology_id PK,FK"] },
  { x: 440, y: 20, w: 150, name: "technologies", cols: ["id PK", "name", "category_id FK"] },
  { x: 10, y: 170, w: 160, name: "media.assets", cols: ["id PK", "url", "kind"] },
  { x: 440, y: 170, w: 150, name: "skill_categories", cols: ["id PK", "name"] },
];

export function XRay() {
  const [on, setOn] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!on) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".xray-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.9, stagger: 0.15, ease: "power2.out" });
      });
    },
    { scope: root, dependencies: [on] },
  );

  return (
    <Section id="xray">
      <SectionHeading index="06" title="X-Ray" kicker="UNDER THE HOOD" />
      <div ref={root} className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="flex flex-col gap-5">
          <p className="font-serif text-3xl italic leading-tight sm:text-4xl">
            Every portfolio shows the result. This one also shows how it works.
          </p>
          <p className="text-muted">
            The project data is modeled as a normalized PostgreSQL schema (1NF, 2NF and 3NF), kept in this repository. Flip the switch to see the tables and the query that shapes the project list.
          </p>
          <button
            type="button"
            aria-pressed={on}
            onClick={() => setOn((v) => !v)}
            className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-ink px-6 font-mono text-[13px] text-paper"
          >
            <span className={`h-2.5 w-2.5 rounded-full ${on ? "bg-signal" : "bg-paper/40"}`} aria-hidden="true" />
            X-RAY {on ? "ON" : "OFF"}
          </button>
        </div>

        <div className="min-h-80 rounded-xl border border-ink bg-paper p-5">
          {!on ? (
            <ul className="flex flex-col">
              {projects.map((p, i) => (
                <li key={p.slug} className="flex items-baseline gap-4 border-t border-ink py-3 first:border-t-0">
                  <span className="font-mono text-[13px] text-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-serif text-3xl">{p.title}</span>
                  <span className="text-sm text-muted">{p.year}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col gap-5">
              <svg viewBox="0 0 600 260" className="h-auto w-full" role="img" aria-label="Entity diagram: projects link to technologies through project_technology; projects reference media.assets; technologies belong to skill_categories.">
                <g fill="none" className="stroke-signal-ink" strokeWidth="2">
                  <path className="xray-line" d="M170 50 H220" />
                  <path className="xray-line" d="M390 50 H440" />
                  <path className="xray-line" d="M90 110 V170" />
                  <path className="xray-line" d="M515 110 V170" />
                </g>
                {boxes.map((b) => (
                  <g key={b.name}>
                    <rect x={b.x} y={b.y} width={b.w} height={20 + b.cols.length * 18 + 14} rx="6" className="fill-layer stroke-ink" />
                    <text x={b.x + 10} y={b.y + 18} fontFamily="var(--font-mono)" fontSize="12" fontWeight="700" className="fill-ink">{b.name}</text>
                    {b.cols.map((c, i) => (
                      <text key={c} x={b.x + 10} y={b.y + 38 + i * 18} fontFamily="var(--font-mono)" fontSize="11" className="fill-muted">{c}</text>
                    ))}
                  </g>
                ))}
              </svg>
              <pre className="overflow-x-auto rounded-lg border border-line bg-[#0E1116] p-4 font-mono text-[12px] leading-relaxed text-[#F2EFE8]"><code>{sql}</code></pre>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
