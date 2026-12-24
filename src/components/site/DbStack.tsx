const layers = [
  { y: 300, label: "media.assets", dim: true },
  { y: 230, label: "project_technology", dim: false },
  { y: 160, label: "technologies", dim: false },
  { y: 90, label: "projects", dim: false },
] as const;

/** Layered "database stack". Each .stack-layer is spread apart on scroll by Hero. */
export function DbStack() {
  return (
    <svg viewBox="0 0 520 440" className="h-auto w-full" aria-hidden="true">
      <line x1="190" y1="90" x2="190" y2="300" className="stroke-ink" strokeWidth="1.5" strokeDasharray="3 5" />
      {layers.map((l) => {
        const top = l.label === "projects";
        return (
          <g key={l.label} className="stack-layer">
            <polygon
              points={`190,${l.y - 50} 330,${l.y} 190,${l.y + 50} 50,${l.y}`}
              className={`${top ? "fill-signal" : l.dim ? "fill-layer-dim" : "fill-layer"} ${l.dim ? "stroke-muted" : "stroke-ink"}`}
              strokeWidth={top ? 2 : 1.5}
              strokeDasharray={l.dim ? "5 4" : undefined}
            />
            <circle cx="190" cy={l.y} r="4" className="fill-ink" />
            <line className="stack-lead stroke-ink" x1="330" y1={l.y} x2="372" y2={l.y} />
            <text x="380" y={l.y + 4} fontFamily="var(--font-mono)" fontSize="12" className="fill-ink">
              {l.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
