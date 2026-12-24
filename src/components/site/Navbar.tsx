"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { RollText } from "./RollText";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="flex h-16 w-full items-center justify-between px-5 sm:px-8 lg:px-14"
      >
        <Link href="/" className="font-display text-sm font-extrabold tracking-tight">
          ABDUL AHAD
        </Link>

        <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {site.nav.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="group">
                <RollText>{item.label}</RollText>
              </Link>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
          <li>
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-mono text-[13px] text-paper"
            >
              Resume
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-paper px-5 pb-6 pt-2 sm:px-8 lg:hidden">
          {site.nav.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-line text-lg font-medium"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-bold text-on-signal"
            >
              View resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
