export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string; // client repo only
  image?: string; // put a screenshot in /public/projects and set e.g. "/projects/hoopclub.jpg"
  challenges: string[];
  improvements: string[];
};

export const projects: Project[] = [
  {
    slug: "tailorflow",
    title: "TailorFlow",
    category: "Full-Stack Systems",
    year: "2025",
    summary: "E-commerce and order management for garment production, with Buyer, Manager and Admin workflows.",
    description:
      "TailorFlow is a full-stack platform where buyers place garment orders, managers track production and admins control the whole system. It has role-based REST APIs behind Firebase authentication, order management with server-side pagination, search and sorting, Stripe Checkout plus Cash on Delivery, and a Docker and GitHub Actions setup.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Firebase", "Stripe", "Docker", "GitHub Actions"],
    liveUrl: "https://tailorflow-f0731.web.app",
    repoUrl: "https://github.com/abd-005/Garments-Order-Production-Tracker-System-Frontend",
    challenges: [
      "Three roles (Buyer, Manager, Admin) needed different screens and different API permissions. I verified the Firebase token on every request on the server and checked the role before any handler ran, so hiding a button in the UI was never the only protection.",
      "Orders can grow into thousands of rows. Loading everything was slow, so I moved pagination, search and sorting to the server and kept the client table thin.",
      "Supporting both Stripe Checkout and Cash on Delivery meant two payment paths for one order lifecycle. I modelled the order status separately from the payment status so both paths end in the same state machine.",
    ],
    improvements: [
      "Add automated API and end-to-end tests so every release is checked against the role rules.",
      "Send email or SMS notifications when an order changes stage.",
      "Add production analytics for managers: throughput per stage, late orders, revenue per week.",
    ],
  },
  {
    slug: "nexa-exchange",
    title: "Nexa Exchange",
    category: "Dashboards & Data",
    year: "2026",
    summary: "A crypto exchange dashboard with live markets, spot trading, wallets and an admin area. Test money only.",
    description:
      "Nexa Exchange combines live market data, candlestick charts, spot trading, instant swap, wallets, staking, price alerts, PnL analytics, KYC and an admin area. Every money movement goes through a SECURITY DEFINER database function protected by Row Level Security, on an append-only ledger.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "TanStack Query", "Zustand", "Lightweight Charts", "Playwright"],
    liveUrl: "https://crypto-exchange-dashboard-rust.vercel.app",
    repoUrl: "https://github.com/abd-005/crypto-exchange-dashboard",
    challenges: [
      "Keeping balances trustworthy: wallets and orders can change only through SECURITY DEFINER functions with a locked search_path, the ledger is append-only (enforced by a trigger), and RLS tests prove users cannot touch each other's rows.",
      "Client retries could apply the same money action twice. I fixed it with idempotency keys: a unique row per user, function and key, plus a transaction-level advisory lock, so a duplicate request returns the first result.",
      "Market data providers fail or throttle. The server tries Binance first, falls back to CoinGecko, caches a 5 second snapshot and exposes the provider in a response header.",
      "Supabase security advisor warnings led me to revoke anon access on the money functions and pin search_path, so grants are the first line of defence and the functions are the second.",
    ],
    improvements: [
      "Rate limits live in memory per edge instance, so they are best-effort. Move them to a shared store such as Redis.",
      "Currency conversion uses illustrative static rates. Replace them with a live FX feed.",
      "Add a Lighthouse audit to CI so performance and accessibility scores are tracked on every change.",
    ],
  },
  {
    slug: "hoopclub",
    title: "HoopClub",
    category: "Frontend Craft",
    year: "2026",
    summary: "A responsive multi-page basketball academy website built from Figma designs.",
    description:
      "HoopClub is a basketball academy website I built independently from Figma designs at Creatibuz Studio. It has reusable layouts, an interactive navigation, carousels and sliders, GSAP and Framer Motion animations, and client-side form validation.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
    liveUrl: "https://hoop-club-zeta.vercel.app",
    repoUrl: "https://github.com/abd-005/hoopClub",
    challenges: [
      "Matching a Figma design pixel by pixel across phone, tablet and desktop. I turned repeated shapes into reusable components with shared spacing and type tokens, so one fix applied everywhere.",
      "Animations looked great on a fast laptop and stuttered on phones. I animated only transform and opacity, and respected prefers-reduced-motion.",
      "Carousels and sliders need to be keyboard and touch friendly, not only mouse friendly. I kept real buttons for controls and tested each one with the keyboard.",
    ],
    improvements: [
      "Connect the class schedule and registration form to a database, with confirmation emails.",
      "Add a small admin area so the academy can edit coaches, programs and news without a developer.",
      "Improve Lighthouse scores further with image sizing audits and font subsetting.",
    ],
  },
];

export const categories = Array.from(new Set(projects.map((p) => p.category)));

export const about = {
  intro:
    "I am a software engineer from Dhaka who likes building products end to end: the database, the API and the interface people actually touch.",
  journey: [
    "I started as a self-taught developer and finished the Complete Web Development course at Programming Hero in late 2025. Real projects taught me more than any tutorial, so I built TailorFlow, a full-stack order system with payments and roles.",
    "In 2026 I worked as a MERN Stack Developer Intern at Jevxo, writing backend APIs and building a Flutter app on my own. Then I joined Creatibuz Studio as a Full Stack Developer, where I built the HoopClub website from Figma and a crypto dashboard with live market data.",
    "Right now I am studying software development with AI engineering, and I am about to finish my CSE degree at Uttara University.",
  ],
  work: "I enjoy backend architecture, clean data models and interfaces that move with intent. The work I like most is the kind where a hard problem, such as money safety or role-based access, has to feel simple to the user.",
  interests: [
    "Collecting UI and motion references from award-winning portfolios",
    "Reading how real systems fail and how teams fix them",
    "Learning in public and turning each project into a short write-up",
  ],
};

export const skillGroups: { name: string; skills: { name: string; level: number }[] }[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 5 },
      { name: "Next.js", level: 5 },
      { name: "TypeScript", level: 4 },
      { name: "Tailwind CSS", level: 5 },
      { name: "GSAP", level: 3 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 4 },
      { name: "Express.js", level: 4 },
      { name: "REST API design", level: 4 },
      { name: "Auth and RBAC", level: 4 },
    ],
  },
  {
    name: "Database",
    skills: [
      { name: "PostgreSQL", level: 4 },
      { name: "MongoDB", level: 4 },
      { name: "Data modeling (3NF)", level: 4 },
      { name: "Supabase", level: 3 },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git and GitHub", level: 5 },
      { name: "Docker", level: 3 },
      { name: "GitHub Actions", level: 3 },
      { name: "Postman", level: 4 },
    ],
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    org: "Creatibuz Studio",
    period: "Sep 2026 – Present",
    points: [
      "Built the responsive multi-page HoopClub basketball academy website from Figma using Next.js, TypeScript and Tailwind CSS.",
      "Built reusable components, animations, carousels, sliders and client-side form validation.",
      "Building a crypto dashboard with live market data, charts, watchlists and portfolio views.",
      "Wrote Next.js route handlers for external API integration, provider fallback, validation and error responses.",
    ],
  },
  {
    role: "MERN Stack Developer Intern",
    org: "Jevxo",
    period: "Jul 2026 – Aug 2026",
    points: [
      "Built backend CRUD APIs for a food subscription platform: categories, products, variants, add-ons and tags, with filtering and pagination.",
      "Independently built a Flutter app with food discovery, cart, wallet, order tracking and subscriptions.",
    ],
  },
];

export const education = {
  degree: "BSc in Computer Science and Engineering",
  school: "Uttara University",
  period: "2021 – 2026",
  cgpa: "3.24 / 4.00",
  note: "Degree completion is pending final university formalities.",
  courses: [
    { name: "Complete Web Development", org: "Programming Hero", period: "Jul 2025 – Dec 2025" },
    { name: "Next Level: Software Development with AI Engineering", org: "Programming Hero", period: "Oct 2026 – Present" },
  ],
};

export type Story = { slug: string; title: string; date: string; excerpt: string; body: string[] };

export const stories: Story[] = [
  {
    slug: "the-day-a-retry-could-spend-money-twice",
    title: "The day a retry could spend money twice",
    date: "December 2026",
    excerpt: "Building a crypto exchange dashboard taught me that a network retry is a bug waiting to happen.",
    body: [
      "While building Nexa Exchange I noticed something uncomfortable. If a user double-clicked Buy, or their connection dropped and the browser retried, the same order could be processed twice. On a normal page that is a nuisance. On an exchange, it is someone losing money.",
      "My first idea was to disable the button after a click. That helps, but it does not protect you from a retry that happens below the UI, such as a flaky network or a repeated request. A button is not a guarantee.",
      "The fix lives in the database. Every money action now carries an idempotency key. A table stores one row per user, function and key, and a transaction-level advisory lock makes sure two simultaneous requests cannot both pass the check. If the same key comes again, the function returns the first result instead of running again.",
      "I also made the ledger append-only with a trigger, so history cannot be quietly rewritten. Then I wrote tests that try to break it from another user account.",
      "The lesson I took away: do not trust the interface to protect the data. Put the rule as close to the data as you can, and then try hard to break it yourself before anyone else does.",
    ],
  },
  {
    slug: "from-figma-to-production-hoopclub",
    title: "From a Figma file to a live site: building HoopClub alone",
    date: "November 2026",
    excerpt: "What I learned shipping my first client-style website as a solo developer.",
    body: [
      "At Creatibuz Studio I was handed a Figma file for a basketball academy and asked to turn it into a real website. It was the first time I owned a whole front end, with nobody to hand the hard parts to.",
      "The first thing I learned was to stop building pages and start building pieces. Buttons, section headings and cards showed up again and again in the design, so I made them once and reused them. When the designer changed a spacing value, I fixed it in one place.",
      "The second lesson was about animation. Early versions looked great on my laptop and janky on a phone. I cut everything down to transform and opacity, tested on a real phone and added a reduced-motion fallback. Fewer effects, better feel.",
      "The third lesson was accessibility. A carousel that only works with a mouse is not finished. I kept real buttons for controls and tried every slider with the keyboard.",
      "HoopClub is live now, and the best part was not the launch. It was realising I could take a design from a blank repository to a deployed site on my own.",
    ],
  },
];

export const video = {
  // Paste your unlisted YouTube video id here, for example "dQw4w9WgXcQ".
  youtubeId: "",
};
