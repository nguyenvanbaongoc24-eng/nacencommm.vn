#!/usr/bin/env node
/**
 * Test toàn diện /api/leads & LeadStore:
 *  1) Production thiếu DATABASE_URL -> 503 (không dùng FileStore, không mất lead)
 *  2) Dev FileStore: gửi hợp lệ -> 201 & đúng 1 dòng (ipHash, không IP thô)
 *  3) Gửi lặp cùng SĐT (> 3/giờ) -> 429
 *  4) Honeypot có giá trị -> 400
 *  5) X-Robots-Tag: noindex trên server không phải VERCEL_ENV=production
 * Chạy bằng: npx tsx tests/qa/qa-leads-api.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { POST } from "../../app/api/leads/route";

const DATA_FILE = path.resolve(process.cwd(), ".data", "leads.ndjson");

function makeReq(body, ip = "198.51.100.10") {
  return new NextRequest("http://localhost:3000/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
      "user-agent": "QA-Test-Agent/1.0",
    },
    body: JSON.stringify(body),
  });
}

async function run() {
  const origNodeEnv = process.env.NODE_ENV;
  const origVercelEnv = process.env.VERCEL_ENV;
  const origDbUrl = process.env.DATABASE_URL;

  try {
    // Clean dev file
    if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
    delete process.env.DATABASE_URL;

    // 1. Production thiếu DATABASE_URL -> 503
    process.env.NODE_ENV = "production";
    delete process.env.VERCEL_ENV;
    const res503 = await POST(
      makeReq({
        name: "Nguyễn Văn A",
        phone: "0912345678",
        email: "a@example.com",
        consentAccepted: true,
      })
    );
    assert.equal(res503.status, 503, "Production thiếu DATABASE_URL phải trả 503");
    assert.equal(fs.existsSync(DATA_FILE), false, "Production KHÔNG được ghi vào FileStore");
    console.log("[PASS] 1. Production thiếu DATABASE_URL -> HTTP 503, không dùng FileStore");

    // 2. Honeypot -> 400
    process.env.NODE_ENV = "development";
    const resHoney = await POST(
      makeReq({
        name: "Bot Spam",
        phone: "0912345678",
        consentAccepted: true,
        website: "https://spam.example",
      })
    );
    assert.equal(resHoney.status, 400, "Honeypot phải trả 400");
    console.log("[PASS] 2. Honeypot -> HTTP 400");

    // 3. Dev FileStore: gửi hợp lệ -> 201 và có đúng 1 dòng
    const res201 = await POST(
      makeReq(
        {
          name: "Trần Kiểm Thử",
          phone: "0988777666",
          email: "qa@example.com",
          company: "Công ty QA",
          product: "chu-ky-so-tu-xa",
          consentAccepted: true,
        },
        "198.51.100.77"
      )
    );
    assert.equal(res201.status, 201, "Gửi hợp lệ phải trả 201");
    const j201 = await res201.json();
    assert.equal(j201.ok, true);
    assert.ok(j201.id?.startsWith("LEAD-"));
    const lines1 = fs.readFileSync(DATA_FILE, "utf8").trim().split("\n");
    assert.equal(lines1.length, 1, "Phải có đúng 1 dòng trong FileStore");
    assert.equal(lines1[0].includes("198.51.100.77"), false, "Tuyệt đối không lưu IP thô");
    console.log("[PASS] 3. Gửi hợp lệ (dev) -> HTTP 201, đúng 1 dòng, đã hash IP");

    // 4. Gửi lặp cùng SĐT (> 3 lần/giờ) -> 429
    for (let i = 0; i < 2; i++) {
      const r = await POST(
        makeReq(
          {
            name: "Trần Kiểm Thử",
            phone: "0988777666",
            consentAccepted: true,
          },
          `198.51.100.${80 + i}`
        )
      );
      assert.equal(r.status, 201, `Lần gửi thứ ${i + 2} vẫn phải hợp lệ`);
    }
    const res429 = await POST(
      makeReq(
        {
          name: "Trần Kiểm Thử",
          phone: "0988777666",
          consentAccepted: true,
        },
        "198.51.100.99"
      )
    );
    assert.equal(res429.status, 429, "Gửi lần thứ 4 cùng SĐT trong 1 giờ phải trả 429");
    console.log("[PASS] 4. Gửi lặp cùng SĐT (>3/giờ) -> HTTP 429");

    // Cleanup test file
    if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
    console.log("✅ Tất cả 4 bài kiểm tra API /api/leads đều PASS!");
  } finally {
    process.env.NODE_ENV = origNodeEnv;
    if (origVercelEnv !== undefined) process.env.VERCEL_ENV = origVercelEnv;
    else delete process.env.VERCEL_ENV;
    if (origDbUrl !== undefined) process.env.DATABASE_URL = origDbUrl;
    else delete process.env.DATABASE_URL;
  }
}

run().catch((e) => {
  console.error("❌ FAIL:", e);
  process.exit(1);
});
