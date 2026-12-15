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
import { proxy } from "../../proxy";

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

    // 5. Hai IP khác nhau sau proxy Vercel (x-forwarded-for lấy phần tử đầu) -> 2 ip_hash khác nhau
    const resIpA = await POST(
      makeReq(
        { name: "Nguyễn IP A", phone: "0911111111", consentAccepted: true },
        "203.0.113.10, 10.0.0.1"
      )
    );
    const resIpB = await POST(
      makeReq(
        { name: "TEST Khách Thử Nghiệm", phone: "0922222222", consentAccepted: true },
        "203.0.113.20, 10.0.0.1"
      )
    );
    assert.equal(resIpA.status, 201);
    assert.equal(resIpB.status, 201);
    const allLines = fs.readFileSync(DATA_FILE, "utf8").trim().split("\n").map((l) => JSON.parse(l));
    const recA = allLines[allLines.length - 2];
    const recB = allLines[allLines.length - 1];
    assert.notEqual(recA.ipHash, recB.ipHash, "Hai IP khác nhau phải tạo hai ip_hash khác nhau");
    assert.equal(recA.status, "new");
    assert.equal(recB.status, "test", "Họ tên bắt đầu bằng TEST phải lưu status='test'");
    console.log("[PASS] 5. Hai IP khác nhau sau proxy -> 2 ip_hash khác nhau; lead TEST -> status='test'");

    // 6. Kiểm tra proxy.ts: noindex có ở Preview/Dev và KHÔNG có ở Production
    process.env.VERCEL_ENV = "preview";
    const previewResp = proxy(new NextRequest("http://localhost:3000/"));
    assert.equal(previewResp.headers.get("X-Robots-Tag"), "noindex, nofollow");

    process.env.VERCEL_ENV = "production";
    const prodResp = proxy(new NextRequest("http://localhost:3000/"));
    assert.equal(prodResp.headers.get("X-Robots-Tag"), null);
    console.log("[PASS] 6. proxy.ts: Preview có X-Robots-Tag noindex, Production không có");

    // Cleanup test file
    if (fs.existsSync(DATA_FILE)) fs.unlinkSync(DATA_FILE);
    console.log("✅ Tất cả 6 bài kiểm tra API /api/leads & proxy.ts đều PASS!");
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
