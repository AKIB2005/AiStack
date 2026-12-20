import { Pool } from "pg";

/** One pg pool per server instance (reused across hot reloads in dev). */
const globalForPool = globalThis as unknown as { aistackPool?: Pool };

export const pool =
  globalForPool.aistackPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  });

if (process.env.NODE_ENV !== "production") globalForPool.aistackPool = pool;
