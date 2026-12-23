import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  // Migrations need the direct (unpooled) connection. `generate` needs none.
  datasource: { url: process.env.DIRECT_URL ?? "" },
});
