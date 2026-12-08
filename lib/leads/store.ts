import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import type { LeadRecord } from "./schema";

export class LeadStorageUnavailableError extends Error {
  readonly code = "LEAD_DB_UNCONFIGURED";
  constructor() {
    super("Lead database is not configured for production environment.");
    this.name = "LeadStorageUnavailableError";
  }
}

export interface LeadStore {
  save(record: LeadRecord): Promise<{ id: string }>;
  countRecentByIpHash(ipHash: string, sinceIso: string): Promise<number>;
  countRecentByPhone(phone: string, sinceIso: string): Promise<number>;
}

/**
 * Băm IP bằng SHA-256 có muối — tuyệt đối không lưu IP thô.
 */
export function hashIp(rawIp: string): string {
  const salt = process.env.LEAD_IP_SALT || "nacencomm-default-dev-salt";
  return crypto.createHash("sha256").update(`${salt}:${rawIp}`).digest("hex");
}

let pgPool: Pool | null = null;

/**
 * Dùng chuỗi kết nối pooled (Neon pooler / PgBouncer) với max: 1 để không giữ pool lớn trên serverless.
 * Schema bảng `leads` được tạo trước bằng `npm run db:migrate`, KHÔNG tự CREATE TABLE trong request.
 */
function getPgPool(): Pool {
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 1,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 5_000,
      ssl: process.env.DATABASE_URL?.includes("localhost") ? undefined : { rejectUnauthorized: false },
    });
  }
  return pgPool;
}

class PostgresLeadStore implements LeadStore {
  async countRecentByIpHash(ipHash: string, sinceIso: string): Promise<number> {
    const pool = getPgPool();
    const res = await pool.query<{ cnt: number }>(
      `SELECT COUNT(*)::int AS cnt FROM leads WHERE ip_hash = $1 AND created_at >= $2`,
      [ipHash, sinceIso]
    );
    return res.rows[0]?.cnt ?? 0;
  }

  async countRecentByPhone(phone: string, sinceIso: string): Promise<number> {
    const pool = getPgPool();
    const res = await pool.query<{ cnt: number }>(
      `SELECT COUNT(*)::int AS cnt FROM leads WHERE phone = $1 AND created_at >= $2`,
      [phone, sinceIso]
    );
    return res.rows[0]?.cnt ?? 0;
  }

  async save(record: LeadRecord): Promise<{ id: string }> {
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
    this.filePath = path.resolve(process.cwd(), ".data", "leads.ndjson");
  }

  private async readAll(): Promise<LeadRecord[]> {
    try {
      const raw = await fs.readFile(this.filePath, "utf8");
      return raw
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          try {
            return JSON.parse(line) as LeadRecord;
          } catch {
            return null;
          }
        })
        .filter((x): x is LeadRecord => x !== null);
    } catch {
      return [];
    }
  }

  async countRecentByIpHash(ipHash: string, sinceIso: string): Promise<number> {
    const sinceMs = Date.parse(sinceIso);
    const records = await this.readAll();
    return records.filter((r) => r.ipHash === ipHash && Date.parse(r.createdAt) >= sinceMs).length;
  }

  async countRecentByPhone(phone: string, sinceIso: string): Promise<number> {
    const sinceMs = Date.parse(sinceIso);
    const records = await this.readAll();
    return records.filter((r) => r.phone === phone && Date.parse(r.createdAt) >= sinceMs).length;
  }

  async save(record: LeadRecord): Promise<{ id: string }> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.appendFile(this.filePath, JSON.stringify(record) + "\n", "utf8");
    return { id: record.id };
  }
}

export function isProductionLikeEnv(): boolean {
  return process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL_ENV);
}

/**
 * Quy tắc không mất dữ liệu:
 * - Có DATABASE_URL -> dùng PostgresLeadStore.
 * - Môi trường production / Vercel (NODE_ENV=production hoặc có VERCEL_ENV) mà thiếu DATABASE_URL
 *   -> ném LeadStorageUnavailableError (HTTP 503), KHÔNG fallback FileStore.
 * - FileLeadStore CHỈ chạy khi NODE_ENV=development (và không có VERCEL_ENV).
 */
export function getLeadStore(): LeadStore {
  if (process.env.DATABASE_URL) {
    return new PostgresLeadStore();
  }
  if (isProductionLikeEnv()) {
    throw new LeadStorageUnavailableError();
  }
  if (process.env.NODE_ENV === "development") {
    return new FileLeadStore();
  }
  throw new LeadStorageUnavailableError();
}
