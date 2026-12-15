#!/usr/bin/env node
/**
 * Kiểm tra biến môi trường theo scope (production | preview | development).
 * BẢO MẬT: Chỉ in TÊN biến và trạng thái (OK / MISSING), tuyệt đối KHÔNG in giá trị.
 *
 * Cách dùng:
 *   node scripts/check-env.mjs
 *   node scripts/check-env.mjs --scope=production --strict
 *   node scripts/check-env.mjs --scope=preview
 */

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const scopeArg = args.find((a) => a.startsWith("--scope="))?.split("=")[1];

const detectedScope =
  scopeArg ||
  (process.env.VERCEL_ENV === "production"
    ? "production"
    : process.env.VERCEL_ENV === "preview"
      ? "preview"
      : process.env.NODE_ENV === "production"
        ? "production"
        : "development");

const SPEC = {
  production: {
    required: ["NEXT_PUBLIC_SITE_URL", "DATABASE_URL", "LEAD_IP_SALT"],
    recommended: [
      "CONTENT_SOURCE",
      "RESEND_API_KEY",
      "EMAIL_TO",
      "EMAIL_FROM",
      "TURNSTILE_SECRET_KEY",
      "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
      "NEXT_PUBLIC_GA_ID",
    ],
  },
  preview: {
    required: ["CONTENT_SOURCE", "DATABASE_URL", "LEAD_IP_SALT"],
    recommended: [
      "NEXT_PUBLIC_SITE_URL",
      "EMAIL_TO",
      "RESEND_API_KEY",
      "NEXT_PUBLIC_GA_ID",
    ],
  },
  development: {
    required: [],
    recommended: [
      "NEXT_PUBLIC_SITE_URL",
      "CONTENT_SOURCE",
      "DATABASE_URL",
      "LEAD_IP_SALT",
      "NEXT_PUBLIC_GA_ID",
    ],
  },
};

const rules = SPEC[detectedScope] || SPEC.development;

function isPresent(name) {
  const val = process.env[name];
  return typeof val === "string" && val.trim().length > 0;
}

console.log(`[check-env] Scope: ${detectedScope} (strict=${strict})`);

let missingRequired = 0;
if (rules.required.length > 0) {
  console.log("\nBiến bắt buộc:");
  for (const name of rules.required) {
    const ok = isPresent(name);
    if (!ok) missingRequired++;
    console.log(`  ${ok ? "[OK]     " : "[MISSING]"} ${name}`);
  }
}

console.log("\nBiến khuyến nghị / tùy chọn:");
for (const name of rules.recommended) {
  const ok = isPresent(name);
  console.log(`  ${ok ? "[OK]     " : "[UNSET]  "} ${name}`);
}

if (missingRequired > 0) {
  console.warn(
    `\n[check-env] Thiếu ${missingRequired} biến bắt buộc cho scope "${detectedScope}".`
  );
  if (strict) process.exit(1);
} else {
  console.log(`\n[check-env] Đủ biến bắt buộc cho scope "${detectedScope}".`);
}
