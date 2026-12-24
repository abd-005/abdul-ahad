const layers = [
  { y: 300, label: "media.assets", fill: "#E4E0D6", dashed: true },
  { y: 230, label: "project_technology", fill: "#F8F6F1", dashed: false },
  { y: 160, label: "technologies", fill: "#F8F6F1", dashed: false },
  { y: 90, label: "projects", fill: "#FF5A1F", dashed: false },
] as const;

/** Layered "database stack". Each .stack-layer is spread apart on scroll by Hero. */
export function DbStack() {
  return (
    <svg viewBox="0 0 520 440" className="h-auto w-full" aria-hidden="true">
      <line x1="190" y1="90" x2="190" y2="300" stroke="#0E1116" strokeWidth="1.5" strokeDasharray="3 5" />
      {layers.map((l) => (
        <g key={l.label} className="stack-layer">
          <polygon
            points={`190,${l.y - 50} 330,${l.y} 190,${l.y + 50} 50,${l.y}`}
            fill={l.fill}
            stroke={l.dashed ? "#6B6F76" : "#0E1116"}
            strokeWidth={l.label === "projects" ? 2 : 1.5}
            strokeDasharray={l.dashed ? "5 4" : undefined}
          />
          <circle cx="190" cy={l.y} r="4" fill="#0E1116" />
          <line className="stack-lead" x1="330" y1={l.y} x2="372" y2={l.y} stroke="#0E1116" />
          <text x="380" y={l.y + 4} fontFamily="var(--font-mono)" fontSize="12" fill="#0E1116">
            {l.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
