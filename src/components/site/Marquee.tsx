const words = ["FULL-STACK", "NEXT.JS", "NODE.JS", "POSTGRES", "GSAP", "TYPESCRIPT", "SVG"];

export function Marquee() {
  const row = words.map((w) => `${w} — `).join("");
  return (
    <div
      className="overflow-hidden bg-signal py-5 font-display text-lg font-medium text-ink sm:text-[22px]"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max whitespace-nowrap">
        <span className="pr-0">{row}</span>
        <span>{row}</span>
      </div>
    </div>
  );
}
