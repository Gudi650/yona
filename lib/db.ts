import "server-only";
import { Pool } from "pg";

// One shared connection to the local PostgreSQL database.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export function query(text: string, values?: unknown[]) {
  return pool.query(text, values);
}
