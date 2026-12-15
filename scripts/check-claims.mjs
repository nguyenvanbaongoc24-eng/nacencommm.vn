import fs from "fs";
import path from "path";

// Danh sách từ cấm nghiêm ngặt theo P0.2
const PROHIBITED_RULES = [
  { pattern: /\beidas\b/i, name: "eIDAS" },
  { pattern: /\bscal2\b/i, name: "SCAL2" },
  { pattern: /\bfips\b/i, name: "FIPS" },
  { pattern: /\biso[\s/-]*27001\b/i, name: "ISO 27001" },
  { pattern: /\b2048[\s-]*bit\b/i, name: "2048-bit" },
  { pattern: /tức\s*thời/i, name: "tức thời" },
  { pattern: /hàng\s*nghìn/i, name: "hàng nghìn" },
  { pattern: /hàng\s*triệu/i, name: "hàng triệu" },
  { pattern: /tuyệt\s*đối/i, name: "tuyệt đối" },
  { pattern: /nhanh\s*nhất/i, name: "nhanh nhất" },
  { pattern: /số\s*1\b/i, name: "số 1" },
];

// Các file / thư mục được phép bỏ qua (tài liệu nghiên cứu, test, build script, nội bộ demo studio)
const IGNORE_PATHS = [
  "node_modules",
  ".next",
  ".git",
  "research",
  "tests",
  "scripts",
];

let violationCount = 0;

function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(process.cwd(), fullPath).replace(/\\/g, "/");

    if (entry.isDirectory()) {
      if (IGNORE_PATHS.some((ign) => relPath.startsWith(ign) || entry.name === ign)) {
        continue;
      }
      scanDirectory(fullPath);
    } else if (/\.(tsx|ts|jsx|js|json|html)$/.test(entry.name)) {
      // Bỏ qua các file cấu hình hoặc schema test
      if (
        entry.name.endsWith(".d.ts") ||
        entry.name === "check-claims.mjs" ||
        entry.name.includes("test-blocks") ||
        entry.name === "certificates.json" // certificates.json chứa định nghĩa tiêu chuẩn đang đối chiếu
      ) {
        continue;
      }

      const content = fs.readFileSync(fullPath, "utf8");
      const lines = content.split("\n");

      lines.forEach((line, lineIdx) => {
        // Bỏ qua dòng comment
        const trimmed = line.trim();
        if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) {
          return;
        }

        PROHIBITED_RULES.forEach((rule) => {
          if (rule.pattern.test(line)) {
            // Cho phép từ trong url test hoặc nội bộ không hiển thị
            console.error(
              `❌ [VIOLATION] [${rule.name}] tại ${relPath}:${lineIdx + 1}\n   => ${trimmed.slice(0, 120)}`
            );
            violationCount++;
          }
        });
      });
    }
  }
}

console.log("🔍 Đang quét toàn bộ chuỗi hiển thị và mock data với danh sách cấm claims...");
["app", "components", "data/mock"].forEach((folder) => {
  if (fs.existsSync(folder)) {
    scanDirectory(folder);
  }
});

const STRICT = process.argv.includes("--strict");

if (violationCount > 0) {
  console.warn(`\n⚠️ CẢNH BÁO: Phát hiện ${violationCount} vị trí khớp danh sách từ cần kiểm chứng (chế độ chỉ cảnh báo${STRICT ? " -> --strict chặn" : ", exit 0"}).`);
  process.exit(STRICT ? 1 : 0);
} else {
  console.log("✅ HOÀN TẤT: Không phát hiện từ cấm nào ngoài danh mục cho phép.");
  process.exit(0);
}
