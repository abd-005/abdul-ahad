# Md Abdul Ahad: Portfolio

Full-stack portfolio built with Next.js (App Router), TypeScript, Tailwind CSS 4, Prisma 7 and PostgreSQL (Neon).

## Data model

Normalized to 3NF. Media metadata lives in its own `media` schema in the same database, so foreign keys still protect it. Files are stored on Cloudinary, the database keeps only `public_id`, size and alt text.

| Rule | Where |
| --- | --- |
| Deleting a project removes its technology links and notes | `onDelete: Cascade` |
| A technology, category or media asset in use cannot be deleted | `onDelete: Restrict` |

## Structure

```
prisma/              schema, SQL migrations, seed
src/lib/db.ts        single Prisma client (Neon adapter)
src/modules/<name>/  one folder per feature, each with queries.ts
```

## Run locally

```bash
pnpm install
cp .env.example .env        # DATABASE_URL (pooled) and DIRECT_URL (direct)
pnpm db:deploy              # apply migrations
pnpm db:seed                # fills an empty database only
pnpm dev
```

Checks: `pnpm lint`, `pnpm typecheck`, `pnpm build`.
