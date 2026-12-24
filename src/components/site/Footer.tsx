import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-ink px-5 py-10 sm:px-8 lg:px-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-sm font-extrabold">ABDUL AHAD</p>
        <ul className="flex flex-wrap gap-3" aria-label="Social links">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-mono text-[13px] underline-offset-4 hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">&copy; 2026 Abdul Ahad. Built with Next.js and GSAP.</p>
      </div>
    </footer>
  );
}
