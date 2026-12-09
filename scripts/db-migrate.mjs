#!/usr/bin/env node
/**
 * Chạy tất cả migration SQL trong db/migrations/ theo thứ tự tăng dần.
 * Idempotent — an toàn khi chạy lặp lại.
 * Cách chạy: npm run db:migrate
 */
import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("[db:migrate] Thiếu biến môi trường DATABASE_URL.");
    process.exit(1);
  }

  const migrationsDir = path.resolve(process.cwd(), "db/migrations");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  const client = new Client({
    connectionString,
    ssl: connectionString.includes("localhost") ? undefined : { rejectUnauthorized: false },
  });

  await client.connect();
  try {
    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
      await client.query(sql);
      console.log(`[db:migrate] Applied ${file}`);
    }
    console.log("[db:migrate] Done.");
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("[db:migrate] Failed:", err instanceof Error ? err.code || "DB_ERROR" : "DB_ERROR");
  process.exit(1);
});
