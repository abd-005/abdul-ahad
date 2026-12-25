import Link from "next/link";
import { about, education, experience, projects, skillGroups, stories } from "@/content/data";
import { site } from "@/content/site";
import { FeaturedCard, Section, SectionHeading } from "./ui";

export function About() {
  return (
    <Section id="about" variant="lines">
      <SectionHeading index="01" title="About me" />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-5 text-[17px] leading-relaxed">
          <p data-split className="font-serif text-3xl italic leading-tight sm:text-4xl">{about.intro}</p>
          {about.journey.map((p) => (<p key={p} data-item className="text-muted">{p}</p>))}
        </div>
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="mb-2 font-mono text-[13px] tracking-wide text-signal-ink">THE WORK I ENJOY</h3>
            <p className="leading-relaxed text-muted">{about.work}</p>
          </div>
          <div>
            <h3 className="mb-2 font-mono text-[13px] tracking-wide text-signal-ink">OUTSIDE OF CODE</h3>
            <ul className="flex flex-col gap-2">
              {about.interests.map((i) => (<li key={i} className="border-t border-line pt-2 text-muted">{i}</li>))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" variant="pop">
      <SectionHeading index="02" title="Skills" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((g) => (
          <div key={g.name} data-item className="rounded-xl border border-ink p-5">
            <h3 className="mb-5 font-display text-lg font-extrabold">{g.name}</h3>
            <ul className="flex flex-col gap-4">
              {g.skills.map((s) => (
                <li key={s.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{s.name}</span>
                    <span className="font-mono text-[12px] text-muted">{s.level}/5</span>
                  </div>
                  <div className="h-2 rounded-full bg-line" role="img" aria-label={`${s.name}: ${s.level} out of 5`}>
                    <div data-bar className="h-2 rounded-full bg-signal" style={{ width: `${s.level * 20}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" variant="timeline">
      <SectionHeading index="03" title="Experience & education" kicker="EXPERIENCE" />
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="mb-6 font-serif text-4xl">Experience</h3>
          <div className="relative"><span data-line aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 bg-ink" /><ol className="flex flex-col gap-8 pl-6">
            {experience.map((e) => (
              <li key={e.org} data-item className="relative">
                <span className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full bg-signal ring-2 ring-ink" aria-hidden="true" />
                <p className="font-mono text-[13px] text-signal-ink">{e.period}</p>
                <h4 className="text-xl font-bold">{e.role}, {e.org}</h4>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-muted">
                  {e.points.map((p) => (<li key={p}>{p}</li>))}
                </ul>
              </li>
            ))}
          </ol>
          </div>
        </div>
        <div id="education" className="scroll-mt-20">
          <h3 className="mb-6 font-serif text-4xl">Education</h3>
          <div className="rounded-xl border border-ink p-6">
            <p className="font-mono text-[13px] text-signal-ink">{education.period}</p>
            <h4 className="mt-1 text-xl font-bold">{education.degree}</h4>
            <p className="text-muted">{education.school}</p>
            <p className="mt-3">CGPA: <strong>{education.cgpa}</strong></p>
            <p className="mt-1 text-sm text-muted">{education.note}</p>
          </div>
          <h4 className="mb-3 mt-8 font-mono text-[13px] tracking-wide text-signal-ink">PROFESSIONAL DEVELOPMENT</h4>
          <ul className="flex flex-col gap-3">
            {education.courses.map((c) => (
              <li key={c.name} className="border-t border-line pt-3">
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-muted">{c.org} · {c.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function ProjectsPreview() {
  return (
    <Section id="projects" variant="clip">
      <SectionHeading index="04" title="Featured work" kicker="PROJECTS" />
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (<FeaturedCard key={p.slug} project={p} index={i} />))}
      </div>
      <div className="mt-16 flex justify-center">
        <Link href="/projects" className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-8 text-lg font-medium text-paper hover:bg-signal hover:text-on-signal">
          View all projects <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    </Section>
  );
}

export function Blog() {
  return (
    <Section id="blog" variant="tilt">
      <SectionHeading index="05" title="Stories" kicker="BLOG" />
      <div className="grid gap-8 md:grid-cols-2">
        {stories.map((s) => (
          <article key={s.slug} data-item className="flex flex-col border-t border-ink pt-4">
            <p className="font-mono text-[13px] text-signal-ink">{s.date}</p>
            <h3 className="mt-2 font-serif text-4xl leading-tight">{s.title}</h3>
            <p className="mt-3 text-muted">{s.excerpt}</p>
            <Link href={`/blog/${s.slug}`} className="mt-5 inline-flex min-h-12 w-fit items-center rounded-full bg-ink px-6 font-medium text-paper hover:bg-signal hover:text-on-signal">
              Read the story<span className="sr-only">: {s.title}</span> &rarr;
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const items = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: "WhatsApp", value: site.phone, href: site.whatsapp },
  ];
  return (
    <Section id="contact" variant="scramble">
      <SectionHeading index="08" title="Let us talk" kicker="CONTACT" />
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((i) => (
          <a key={i.label} data-item href={i.href} target={i.label === "WhatsApp" ? "_blank" : undefined} rel="noopener noreferrer" className="group flex min-h-32 flex-col justify-between rounded-xl border border-ink p-6 hover:bg-ink hover:text-paper">
            <span className="font-mono text-[13px] text-signal-ink group-hover:text-signal">{i.label.toUpperCase()}</span>
            <span data-scramble className="break-all text-xl font-medium">{i.value}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
