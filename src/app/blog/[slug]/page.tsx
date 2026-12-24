import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stories } from "@/content/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = stories.find((x) => x.slug === slug);
  return { title: s ? `${s.title} | Abdul Ahad` : "Story" };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const s = stories.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <main className="flex-1 px-5 py-12 sm:px-8 lg:px-14">
      <Link href="/#blog" className="inline-flex min-h-11 items-center font-mono text-[13px] underline-offset-4 hover:underline">&larr; All stories</Link>
      <article className="mt-6 max-w-3xl">
        <p className="font-mono text-[13px] text-signal-ink">{s.date}</p>
        <h1 className="mt-2 font-serif text-5xl leading-[1.05] sm:text-7xl">{s.title}</h1>
        <div className="mt-10 flex flex-col gap-6 text-[18px] leading-relaxed text-muted">
          {s.body.map((para) => (<p key={para}>{para}</p>))}
        </div>
      </article>
    </main>
  );
}
