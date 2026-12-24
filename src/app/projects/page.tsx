import type { Metadata } from "next";
import { categories, projects } from "@/content/data";
import { ProjectCard, SectionHeading } from "@/components/site/ui";

export const metadata: Metadata = { title: "Projects | Abdul Ahad" };

export default function ProjectsPage() {
  return (
    <main className="flex-1 px-5 py-16 sm:px-8 lg:px-14">
      <SectionHeading index="04" title="Projects" />
      <nav aria-label="Project categories" className="mb-12 flex flex-wrap gap-3">
        {categories.map((c) => (
          <a key={c} href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/30 px-4 font-mono text-[13px] hover:border-ink">
            {c}
          </a>
        ))}
      </nav>
      {categories.map((c) => (
        <section key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")} className="mb-16 scroll-mt-20">
          <h2 className="mb-8 font-serif text-5xl italic sm:text-6xl">{c}</h2>
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {projects.filter((p) => p.category === c).map((p) => (
              <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
