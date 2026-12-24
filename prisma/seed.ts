import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DIRECT_URL }),
});

const skills = {
  Languages: ["JavaScript", "TypeScript", "Python", "C++", "Java"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "TanStack Query", "Zustand", "Lightweight Charts"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  "Database & Auth": ["MongoDB", "PostgreSQL", "Supabase", "Firebase", "JWT"],
  "Tools & Platforms": ["Git", "GitHub", "Postman", "Docker", "GitHub Actions", "Stripe", "Playwright"],
  Animation: ["GSAP", "Framer Motion"],
};

const projects = [
  {
    slug: "tailorflow",
    title: "TailorFlow",
    summary: "Full-stack e-commerce and order management system.",
    description:
      "A platform with Buyer, Manager and Admin workflows: REST APIs, Firebase authentication, role-based access control, order management, server-side pagination, Stripe Checkout and Cash on Delivery, with Docker and GitHub Actions CI.",
    liveUrl: "https://tailorflow-f0731.web.app",
    repoUrl: "https://github.com/abd-005/Garments-Order-Production-Tracker-System-Frontend",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Firebase", "Stripe", "Docker", "GitHub Actions"],
  },
  {
    slug: "hoopclub",
    title: "HoopClub",
    summary: "Basketball academy website built from Figma designs.",
    description:
      "A responsive multi-page website with reusable layouts, interactive navigation, carousels and sliders, GSAP and Framer Motion animations, and client-side form validation.",
    liveUrl: "https://hoop-club-zeta.vercel.app",
    repoUrl: "https://github.com/abd-005/hoopClub",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
  },
  {
    slug: "nexa-exchange",
    title: "Nexa Exchange",
    summary: "Crypto exchange and digital asset dashboard, test money only.",
    description:
      "A crypto dashboard with live market data, candlestick charts, spot trading, instant swap, wallets, staking, price alerts, PnL analytics, KYC and an admin area. Every money movement is a SECURITY DEFINER database function protected by Row Level Security, on an append-only ledger.",
    liveUrl: "https://crypto-exchange-dashboard-rust.vercel.app",
    repoUrl: "https://github.com/abd-005/crypto-exchange-dashboard",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "TanStack Query", "Zustand", "Lightweight Charts", "Framer Motion", "Playwright"],
    notes: [
      { kind: "challenge" as const, body: "Keeping balances trustworthy: wallets and orders can change only through SECURITY DEFINER functions with a locked search_path, the ledger is append-only (enforced by a trigger), and RLS tests prove users cannot touch each other's rows." },
      { kind: "challenge" as const, body: "Client retries could apply the same money action twice. Fixed with idempotency keys: a unique row per (user, function, key) plus a transaction-level advisory lock, so a duplicate request returns the first result." },
      { kind: "challenge" as const, body: "Market data providers fail or throttle. The server tries Binance first, falls back to CoinGecko, caches a 5 second snapshot, and exposes the provider in a response header." },
      { kind: "challenge" as const, body: "Supabase security advisor warnings led to revoking anon access on the money functions and pinning search_path, so the grant layer is the first line of defence and the functions are the second." },
      { kind: "improvement" as const, body: "Rate limits live in memory per edge instance, so they are best-effort. Move them to a shared store such as Redis." },
      { kind: "improvement" as const, body: "Currency conversion uses illustrative static rates. Replace them with a live FX feed." },
      { kind: "improvement" as const, body: "Add a Lighthouse audit to CI so performance and accessibility scores are tracked on every change." },
    ],
  },
];

async function main() {
  // Seed only an empty database, so dashboard edits are never overwritten.
  if (await db.profile.count()) return console.log("Database already seeded.");

  await db.$transaction(async (tx) => {
    await tx.profile.create({
      data: {
        name: "Md Abdul Ahad",
        title: "Software Engineer",
        bio: "Computer Science and Engineering graduate with hands-on experience developing full-stack web applications using JavaScript, TypeScript, React, Next.js, Node.js and Express.js, with an interest in building reliable, maintainable software.",
        email: "abd.me7@gmail.com",
        phone: "+880 182 808 4354",
      },
    });
    await tx.socialLink.createMany({
      data: [
        { platform: "GitHub", url: "https://github.com/abd-005", position: 1 },
        { platform: "LinkedIn", url: "https://www.linkedin.com/in/ab0ahad", position: 2 },
      ],
    });
    for (const [position, [name, items]] of Object.entries(skills).entries()) {
      await tx.skillCategory.create({
        data: { name, position, technologies: { create: items.map((n) => ({ name: n })) } },
      });
    }
    for (const [position, { stack, notes = [], ...project }] of projects.entries()) {
      await tx.project.create({
        data: {
          ...project,
          position,
          technologies: { create: stack.map((name) => ({ technology: { connect: { name } } })) },
          notes: { create: notes.map((note, index) => ({ ...note, position: index })) },
        },
      });
    }
    const jobs = [
      {
        company: "Creatibuz Studio",
        role: "Full Stack Developer",
        start: "2026-09-01",
        end: null,
        points: [
          "Developed a responsive, multi-page basketball academy website from Figma designs using Next.js, React, TypeScript and Tailwind CSS.",
          "Built reusable components and interactive features including animations, carousels, sliders and form validation.",
          "Implemented Next.js Route Handlers for external API integration, provider fallback, input validation and error responses.",
        ],
      },
      {
        company: "Jevxo",
        role: "MERN Stack Developer Intern",
        start: "2026-07-01",
        end: "2026-08-31",
        points: [
          "Contributed backend CRUD APIs for a food subscription platform with filtering and pagination.",
          "Built a Flutter mobile app with food discovery, cart, wallet, order tracking, subscription and profile features.",
          "Structured the mobile codebase to support future backend API integration.",
        ],
      },
    ];
    for (const job of jobs) {
      await tx.experience.create({
        data: {
          company: job.company,
          role: job.role,
          startDate: new Date(job.start),
          endDate: job.end ? new Date(job.end) : null,
          points: { create: job.points.map((body, position) => ({ body, position })) },
        },
      });
    }
    await tx.education.create({
      data: {
        institute: "Uttara University",
        degree: "BSc in Computer Science and Engineering",
        startYear: 2021,
        endYear: 2026,
        cgpa: 3.24,
      },
    });
  }, { timeout: 30_000 });
  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
