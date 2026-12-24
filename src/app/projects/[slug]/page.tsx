import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/data";
import { ProjectMedia } from "@/components/site/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} | Abdul Ahad` : "Project" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="flex-1 px-5 py-12 sm:px-8 lg:px-14">
      <Link href="/projects" className="inline-flex min-h-11 items-center font-mono text-[13px] underline-offset-4 hover:underline">&larr; All projects</Link>
      <p className="mt-6 font-mono text-[13px] text-signal-ink">{p.category.toUpperCase()}{p.year ? ` · ${p.year}` : ""}</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl">{p.title}</h1>

      <div className="mt-8 aspect-[8/5] max-h-[70vh] w-full overflow-hidden rounded-xl border border-ink">
        <ProjectMedia project={p} index={index} />
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-10">
          <section>
            <h2 className="mb-3 font-serif text-4xl">About the project</h2>
            <p className="text-[17px] leading-relaxed text-muted">{p.description}</p>
          </section>
          <section>
            <h2 className="mb-3 font-serif text-4xl">Challenges I faced</h2>
            <ul className="flex list-disc flex-col gap-3 pl-5 leading-relaxed text-muted">
              {p.challenges.map((c) => (<li key={c}>{c}</li>))}
            </ul>
          </section>
          <section>
            <h2 className="mb-3 font-serif text-4xl">Future improvements</h2>
            <ul className="flex list-disc flex-col gap-3 pl-5 leading-relaxed text-muted">
              {p.improvements.map((c) => (<li key={c}>{c}</li>))}
            </ul>
          </section>
        </div>

        <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
          <div>
            <h2 className="mb-3 font-mono text-[13px] tracking-wide text-signal-ink">MAIN TECHNOLOGY STACK</h2>
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (<li key={s} className="rounded-full border border-ink/30 px-3 py-1 font-mono text-[12px]">{s}</li>))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-bold text-on-signal">Live project &#8599;</a>
            <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-6 font-medium">GitHub (client) &#8599;</a>
          </div>
        </aside>
      </div>

      <Link href={`/projects/${next.slug}`} className="mt-16 flex flex-col gap-1 border-t border-ink pt-6 hover:text-signal-ink">
        <span className="font-mono text-[13px]">NEXT PROJECT</span>
        <span className="font-serif text-5xl">{next.title} &rarr;</span>
      </Link>
    </main>
  );
}
