import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";
import { getRuntimeEnvironment } from "@/lib/runtime-env";

export async function getDb() {
  const db = await getDbOrNull();
  if (db) return db;

  throw new Error(
    "Cloudflare D1 binding `DB` is unavailable. Set the `d1` field in .openai/hosting.json to `DB` or let your control plane inject the real binding values before using the database."
  );
}

export async function getDbOrNull() {
  const env = await getRuntimeEnvironment();
  if (!env.DB) return null;

  return drizzle(env.DB as D1Database, { schema });
}
