import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import type { LeadRecord } from "./schema";

export interface LeadStore {
  save(record: LeadRecord): Promise<{ id: string }>;
}

/**
 * Băm IP bằng SHA-256 có muối — tuyệt đối không lưu IP thô.
 */
export function hashIp(rawIp: string): string {
  const salt = process.env.LEAD_IP_SALT || "nacencomm-default-dev-salt";
  return crypto.createHash("sha256").update(`${salt}:${rawIp}`).digest("hex");
}

let pgPool: Pool | null = null;
let tableEnsured = false;

function getPgPool(): Pool {
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 15_000,
      connectionTimeoutMillis: 5_000,
      ssl: process.env.DATABASE_URL?.includes("localhost") ? undefined : { rejectUnauthorized: false },
    });
  }
  return pgPool;
}

class PostgresLeadStore implements LeadStore {
  async ensureTable(): Promise<void> {
    if (tableEnsured) return;
    const pool = getPgPool();
    await pool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL DEFAULT '',
        company TEXT NOT NULL DEFAULT '',
        product TEXT NOT NULL DEFAULT '',
        message TEXT NOT NULL DEFAULT '',
        source_url TEXT NOT NULL DEFAULT '',
        utm JSONB NOT NULL DEFAULT '{}'::jsonb,
        ip_hash TEXT NOT NULL,
        user_agent TEXT NOT NULL DEFAULT '',
        consent_at TIMESTAMPTZ NOT NULL,
        consent_version TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new'
      );
    `);
    tableEnsured = true;
  }

  async save(record: LeadRecord): Promise<{ id: string }> {
    await this.ensureTable();
    const pool = getPgPool();
    await pool.query(
      `INSERT INTO leads (
        id, created_at, name, phone, email, company, product, message,
        source_url, utm, ip_hash, user_agent, consent_at, consent_version, status
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10::jsonb, $11, $12, $13, $14, $15
      )`,
      [
        record.id,
        record.createdAt,
        record.name,
        record.phone,
        record.email,
        record.company,
        record.product,
        record.message,
        record.sourceUrl,
        JSON.stringify(record.utm ?? {}),
        record.ipHash,
        record.userAgent,
        record.consentAt,
        record.consentVersion,
        record.status,
      ]
    );
    return { id: record.id };
  }
}

class FileLeadStore implements LeadStore {
  private readonly filePath: string;

  constructor() {
    const dir = process.env.VERCEL ? "/tmp/nacencomm-leads" : path.resolve(process.cwd(), ".data");
    this.filePath = path.join(dir, "leads.ndjson");
  }

  async save(record: LeadRecord): Promise<{ id: string }> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.appendFile(this.filePath, JSON.stringify(record) + "\n", "utf8");
    return { id: record.id };
  }
}

export function getLeadStore(): LeadStore {
  if (process.env.DATABASE_URL) {
    return new PostgresLeadStore();
  }
  return new FileLeadStore();
}
