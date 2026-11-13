import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const requiredColumns = ['title', 'type', 'version', 'effective_date', 'checksum_sha256', 'file_path', 'owner', 'approver'];
function csv(text) { const lines = text.trim().split(/\r?\n/).map((line) => line.split(',').map((value) => value.trim())); const [head, ...rows] = lines; const missing = requiredColumns.filter((key) => !head?.includes(key)); if (missing.length) throw new Error(`Thiếu cột: ${missing.join(', ')}.`); return rows.map((row, i) => ({ ...Object.fromEntries(head.map((key, j) => [key, row[j] ?? ''])), __line: i + 2 })); }
const iso = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00Z`).valueOf());
const args = process.argv.slice(2); const index = args.indexOf('--file'); const source = index >= 0 ? args[index + 1] : 'thu-vien-tai-lieu.csv'; const apply = args.includes('--apply');
const rows = csv(await readFile(path.resolve(source), 'utf8'));
const validated = [];
for (const row of rows) {
  const prefix = `Dòng ${row.__line}:`;
  if (!row.title.startsWith('[MẪU]') && process.env.ALLOW_APPROVED_NACENCOMM_IMPORT !== 'true') throw new Error(`${prefix} chỉ nhận dữ liệu [MẪU] nếu chưa có phê duyệt import.`);
  if (!iso(row.effective_date) || !row.owner || !row.approver) throw new Error(`${prefix} thiếu ngày hiệu lực, owner hoặc người duyệt.`);
  const absolute = path.resolve(path.dirname(source), row.file_path);
  const bytes = await readFile(absolute); const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== row.checksum_sha256.toLowerCase()) throw new Error(`${prefix} SHA-256 không khớp; từ chối import.`);
  validated.push({ row, absolute, checksum: actual });
}
if (!apply) { console.log(`DRY RUN PASS: ${validated.length} Document [MẪU] checksum hợp lệ; không ghi CMS.`); process.exit(0); }
const url = process.env.STRAPI_URL; const token = process.env.STRAPI_IMPORT_TOKEN;
if (!url || !token) throw new Error('--apply cần STRAPI_URL và STRAPI_IMPORT_TOKEN chỉ dùng development/staging.');
for (const { row, absolute, checksum } of validated) {
  const form = new FormData(); form.append('files', new Blob([await readFile(absolute)]), path.basename(absolute));
  const uploaded = await fetch(`${url.replace(/\/$/, '')}/api/upload`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form });
  if (!uploaded.ok) throw new Error(`Upload Document thất bại: HTTP ${uploaded.status}.`);
  const [file] = await uploaded.json();
  const data = { title: row.title, type: row.type, version: row.version, effectiveDate: row.effective_date, checksumSha256: checksum, file: file.documentId ?? file.id, documentStatus: 'Draft', owner: row.owner, approver: row.approver };
  const response = await fetch(`${url.replace(/\/$/, '')}/api/documents`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) });
  if (!response.ok) throw new Error(`Tạo Document Draft thất bại: HTTP ${response.status}.`);
}
console.log(`IMPORTED DRAFT: ${validated.length} Document.`);
