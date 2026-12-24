import { video } from "@/content/data";
import { Section, SectionHeading } from "./ui";

const beats = [
  { t: "0:00", text: "Designation: Software Engineer (full-stack)." },
  { t: "0:10", text: "My journey in 30 seconds: self-taught, internship, studio work." },
  { t: "0:45", text: "What I have learned so far, and what I plan to learn next." },
];

export function VideoResume() {
  return (
    <Section id="video">
      <SectionHeading index="07" title="Video resume" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="aspect-video overflow-hidden rounded-xl border border-ink bg-ink">
          {video.youtubeId ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
              title="Abdul Ahad video resume"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center font-mono text-sm text-paper">
              Video resume uploading soon
            </div>
          )}
        </div>
        <ol className="flex flex-col gap-4">
          {beats.map((b) => (
            <li key={b.t} className="flex gap-4 border-t border-ink pt-3">
              <span className="font-mono text-[13px] text-signal-ink">{b.t}</span>
              <span className="text-muted">{b.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
