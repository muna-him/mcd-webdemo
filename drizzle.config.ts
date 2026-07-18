import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const raw = process.env.DATABASE_URL;
if (!raw) {
  throw new Error("DATABASE_URL is required to run drizzle commands");
}

function buildConnectionString(url: string): string {
  if (url.includes("pooler.supabase.com")) return url;
  const match = url.match(
    /postgresql:\/\/postgres:([^@]+)@db\.([^.]+)\.supabase\.co/,
  );
  if (!match) return url;
  const password = match[1];
  const projectRef = match[2];
  return `postgresql://postgres.${projectRef}:${password}@aws-0-eu-west-1.pooler.supabase.com:5432/postgres`;
}

const connectionString = buildConnectionString(raw);

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: connectionString,
    ssl: { rejectUnauthorized: false },
  },
});
