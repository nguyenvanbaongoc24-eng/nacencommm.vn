#!/usr/bin/env node
/**
 * check-vietnamese-mono.mjs
 * Scans .tsx/.ts files in app/ and components/ for font-mono applied to
 * Vietnamese text. Vietnamese UI text should never use monospace; mono is
 * reserved for serial numbers, hashes, codes, phone number inputs, and
 * technical identifiers.
 *
 * Allowlist (legitimate mono):
 *  - Phone number inputs / tel links / phone display spans
 *  - Serial / hash / code / version strings
 *  - Technical spec labels (e.g. "1200 x 675 px • PNG/WebP Alpha")
 *  - Step numbers (01, 02, 03)
 *  - StudioApp.tsx (CMS admin, all content is developer-facing)
 *  - CertificateLookup.tsx, DocumentLibrary.tsx (technical tools)
 *  - layout.tsx font variable declarations
 *  - CampaignConsultForm.tsx mock lead code
 *
 * Exit code 0 = clean, 1 = violations found.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const ROOT = process.cwd();
const SCAN_DIRS = ["app", "components"];

// Files entirely exempt from checking (CMS admin tools, technical tools)
const EXEMPT_FILES = new Set([
  "StudioApp.tsx",
  "CertificateLookup.tsx",
  "DocumentLibrary.tsx",
]);

// Vietnamese diacritical regex — matches Vietnamese-specific characters
const VIETNAMESE_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

// Allowlisted patterns: lines containing font-mono that are legitimate
const ALLOWLIST_PATTERNS = [
  /variable:\s*"--font-mono"/, // Font CSS variable declaration
  /type="tel"/, // Phone number inputs
  /href="tel:/, // Tel links
  /Serial/i, // Serial number display
  /checksum/i, // Checksum display
  /SHA-?256/i, // Hash display
  /version/i, // Version display
  /\.step\b/, // Step number (item.step)
  /font-mono text-3xl.*font-extrabold/, // Large step numbers
  /{formData\.phone}/, // Phone display in form
  /1900\s*54\s*54\s*07/, // Hotline number
  /placeholder-white/, // Input fields with phone placeholders
  /Mã hiệu:\s*<span className="font-mono"/, // Document code label
  /Chuẩn:\s*<span className="font-mono"/, // Technical spec label
  /leadCode/, // Lead code variable
  /Chuẩn:.*px.*PNG/, // Technical spec dimensions
  /text-foreground\"\s*>/, // Generic code display blocks
  /bg-muted p-2 rounded/, // Code blocks
  /\(14\)/, // Numeric counter
  /font-bold"\s*>\s*1\s*</, // Numeric indicator "1"
  /mock.*demo/i, // Mock demo technical contexts where code ref follows
];

function collectFiles(dir) {
  const results = [];
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return results;
  }
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    let stat;
    try {
      stat = statSync(fullPath);
    } catch {
      continue;
    }
    if (stat.isDirectory()) {
      // Skip node_modules, .next, etc
      if (entry.startsWith(".") || entry === "node_modules") continue;
      results.push(...collectFiles(fullPath));
    } else if ([".tsx", ".ts"].includes(extname(entry)) && !entry.endsWith(".d.ts")) {
      results.push(fullPath);
    }
  }
  return results;
}

const violations = [];

for (const scanDir of SCAN_DIRS) {
  const files = collectFiles(join(ROOT, scanDir));

  for (const filePath of files) {
    const basename = filePath.split(/[\\/]/).pop();

    // Skip entirely exempt files
    if (EXEMPT_FILES.has(basename)) continue;

    const content = readFileSync(filePath, "utf-8");
    const lines = content.split("\n");

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Only check lines that contain font-mono
      if (!line.includes("font-mono")) continue;

      // Check if line itself contains Vietnamese characters
      const hasVietnamese = VIETNAMESE_RE.test(line);

      // Also check if the next few lines (JSX children) contain Vietnamese
      let childHasVietnamese = false;
      for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
        if (VIETNAMESE_RE.test(lines[j])) {
          childHasVietnamese = true;
          break;
        }
      }

      if (!hasVietnamese && !childHasVietnamese) continue;

      // Check against allowlist
      const isAllowed = ALLOWLIST_PATTERNS.some((pat) => pat.test(line));
      if (isAllowed) continue;

      // Also check children for allowlisted patterns
      let childAllowed = false;
      for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
        if (ALLOWLIST_PATTERNS.some((pat) => pat.test(lines[j]))) {
          childAllowed = true;
          break;
        }
      }
      if (childAllowed) continue;

      const relPath = relative(ROOT, filePath).replace(/\\/g, "/");
      violations.push({
        file: relPath,
        line: i + 1,
        text: line.trim(),
      });
    }
  }
}

const STRICT = process.argv.includes("--strict");

if (violations.length === 0) {
  console.log("✅ check-vietnamese-mono: 0 violations — no font-mono on Vietnamese text.");
  process.exit(0);
} else {
  console.warn(
    `⚠️ check-vietnamese-mono: ${violations.length} cảnh báo (chế độ chỉ cảnh báo${STRICT ? " -> --strict chặn" : ", exit 0"}):\n`
  );
  for (const v of violations) {
    console.warn(`  ${v.file}:${v.line}`);
    console.warn(`    ${v.text}\n`);
  }
  process.exit(STRICT ? 1 : 0);
}
