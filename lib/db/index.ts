import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;

export const hasDatabaseUrl = Boolean(databaseUrl && databaseUrl.trim().length > 0);

export function getDb() {
  if (!hasDatabaseUrl || !databaseUrl) {
    return null;
  }
  return neon(databaseUrl);
}
