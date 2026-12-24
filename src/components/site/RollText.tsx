/** Text-roll hover. The parent element needs the `group` class. */
export function RollText({ children, className = "leading-[1.3]" }: { children: string; className?: string }) {
  const move =
    "transition-transform duration-300 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none";
  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`}>
      <span className={`block ${move}`}>{children}</span>
      <span aria-hidden="true" className={`absolute left-0 top-full block text-signal-ink ${move}`}>
        {children}
      </span>
    </span>
  );
}
