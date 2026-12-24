import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/data";
import { Reveal } from "./Reveal";

export function SectionHeading({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-2 border-b border-ink pb-4 sm:mb-14">
      <span className="font-mono text-[13px] tracking-wide text-signal-ink">{index} / {kicker ?? title.toUpperCase()}</span>
      <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">{title}</h2>
    </div>
  );
}

export function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 w-full px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
      <Reveal>{children}</Reveal>
    </section>
  );
}

const hues = ["#FF5A1F", "#0E1116", "#C23C00"];

export function ProjectCover({ project, index = 0 }: { project: Project; index?: number }) {
  const bg = hues[index % hues.length];
  const fg = bg === "#0E1116" ? "#F2EFE8" : "#0E1116";
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label={`${project.title} cover`}>
      <rect width="640" height="400" fill={bg} />
      <g stroke={fg} strokeOpacity=".18">
        {[80, 160, 240, 320].map((y) => (<line key={y} x1="0" x2="640" y1={y} y2={y} />))}
        {[128, 256, 384, 512].map((x) => (<line key={x} y1="0" y2="400" x1={x} x2={x} />))}
      </g>
      <text x="32" y="64" fontFamily="var(--font-mono)" fontSize="16" fill={fg}>{project.category.toUpperCase()}</text>
      <text x="32" y="340" fontFamily="var(--font-display)" fontWeight="800" fontSize="64" letterSpacing="-3" fill={fg}>{project.title}</text>
    </svg>
  );
}

export function ProjectMedia({ project, index }: { project: Project; index: number }) {
  return project.image ? (
    <Image src={project.image} alt={`${project.title} screenshot`} width={1280} height={800} className="h-full w-full object-cover" />
  ) : (
    <ProjectCover project={project} index={index} />
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group flex flex-col border-t border-ink pt-4">
      <div className="mb-4 flex items-baseline gap-4">
        <span className="font-mono text-[13px] text-signal-ink">{String(index + 1).padStart(2, "0")}</span>
        <span className="text-sm text-muted">{project.year}</span>
      </div>
      <div className="aspect-[8/5] overflow-hidden rounded-lg border border-line">
        <ProjectMedia project={project} index={index} />
      </div>
      <h3 className="mt-5 overflow-hidden font-serif text-4xl leading-none sm:text-5xl">
        <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-[0.08em] motion-reduce:transition-none">{project.title}</span>
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Main technologies">
        {project.stack.slice(0, 4).map((s) => (
          <li key={s} className="rounded-full border border-ink/30 px-3 py-1 font-mono text-[12px]">{s}</li>
        ))}
      </ul>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-6 inline-flex min-h-12 w-fit items-center rounded-full bg-ink px-6 font-medium text-paper hover:bg-signal hover:text-ink"
      >
        View details<span className="sr-only">: {project.title}</span> &rarr;
      </Link>
    </article>
  );
}
