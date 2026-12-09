import "dotenv/config"
import { defineConfig } from "prisma/config"

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  datasource: {
    // CLI (migrate/db push) uses the direct connection; the app uses DATABASE_URL via the pg adapter.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
})
