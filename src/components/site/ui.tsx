import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/data";
import { Reveal, type RevealVariant } from "./Reveal";
import { RollText } from "./RollText";
export { SectionHeading } from "./SectionHeading";

export function Section({ id, children, variant }: { id: string; children: React.ReactNode; variant?: RevealVariant }) {
  return (
    <section id={id} className="scroll-mt-16 w-full px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
      <Reveal variant={variant}>{children}</Reveal>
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
    <article data-item className="group flex flex-col border-t border-ink pt-4">
      <div className="mb-4 flex items-baseline gap-4">
        <span className="font-mono text-[13px] text-signal-ink">{String(index + 1).padStart(2, "0")}</span>
        {project.year && <span className="text-sm text-muted">{project.year}</span>}
      </div>
      <div className="aspect-[8/5] overflow-hidden rounded-lg border border-line">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none">
          <div data-parallax className="h-full w-full">
            <ProjectMedia project={project} index={index} />
          </div>
        </div>
      </div>
      <h3 className="mt-5 font-serif text-4xl sm:text-5xl">
        <RollText className="leading-[1.15]">{project.title}</RollText>
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Main technologies">
        {project.stack.slice(0, 4).map((s) => (
          <li key={s} className="rounded-full border border-ink/30 px-3 py-1 font-mono text-[12px]">{s}</li>
        ))}
      </ul>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-6 inline-flex min-h-12 w-fit items-center rounded-full bg-ink px-6 font-medium text-paper hover:bg-signal hover:text-on-signal"
      >
        View details<span className="sr-only">: {project.title}</span> &rarr;
      </Link>
    </article>
  );
}

/** Large showcase card for the homepage "Featured work" section. The whole card is one link. */
export function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-item
      className="group flex flex-col gap-5 md:even:mt-24"
      aria-label={`${project.title}: view case study`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
        <div data-parallax className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none">
          <ProjectMedia project={project} index={index} />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-mono text-[12px] text-ink backdrop-blur">
          {String(index + 1).padStart(2, "0")} / {project.category}
        </span>
        <span aria-hidden="true" className="absolute bottom-4 right-4 flex size-14 items-center justify-center rounded-full bg-signal text-xl text-on-signal opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:translate-y-2 sm:group-hover:translate-y-0">
          &nearr;
        </span>
      </div>
      <div className="flex items-start justify-between gap-6">
        <h3 className="font-serif text-4xl leading-[1.1] sm:text-5xl">
          <RollText className="leading-[1.15]">{project.title}</RollText>
        </h3>
        {project.year && <span className="pt-2 font-mono text-[13px] text-muted">{project.year}</span>}
      </div>
      <p className="-mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{project.summary}</p>
    </Link>
  );
}
