import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../lib/env";
import { logger } from "../lib/logger";
import * as schema from "@db/schema";
import * as relations from "@db/relations";

const fullSchema = { ...schema, ...relations };

let instance: ReturnType<typeof drizzle<typeof fullSchema>>;

function buildConnectionString(raw: string): string {
  if (!raw) return raw;

  if (raw.includes("pooler.supabase.com")) return raw;

  const match = raw.match(
    /postgresql:\/\/postgres:([^@]+)@db\.([^.]+)\.supabase\.co/,
  );
  if (!match) return raw;

  const password = match[1];
  const projectRef = match[2];
  const pooler = `postgresql://postgres.${projectRef}:${password}@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
  logger.info("db", `Rewrote broken db.*.supabase.co URL to transaction pooler for project ${projectRef}`);
  return pooler;
}

export function getDb() {
  if (!instance) {
    const connectionString = buildConnectionString(env.databaseUrl);
    logger.info("db", `Connecting with host: ${new URL(connectionString).hostname}`);
    const pool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 5_000,
    });
    instance = drizzle(pool, { schema: fullSchema });
  }
  return instance;
}
