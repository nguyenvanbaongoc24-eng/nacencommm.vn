import { readFile } from 'node:fs/promises';
import path from 'node:path';

const requiredColumns = ['ten_goi', 'product_document_id', 'thoi_han_thang', 'don_gia', 'hieu_luc_tu', 'hieu_luc_den', 'nguoi_duyet', 'approval_status', 'cong_khai', 'da_gom_vat', 'price_display'];

function parseCsv(text) {
  const rows = []; let row = []; let cell = ''; let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]; const next = text[i + 1];
    if (char === '"' && quoted && next === '"') { cell += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === ',' && !quoted) { row.push(cell.trim()); cell = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && next === '\n') i += 1;
      row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = '';
    } else cell += char;
  }
  row.push(cell.trim()); if (row.some(Boolean)) rows.push(row);
  const [header, ...body] = rows;
  if (!header) throw new Error('CSV trống.');
  const missing = requiredColumns.filter((column) => !header.includes(column));
  if (missing.length) throw new Error(`Thiếu cột bắt buộc: ${missing.join(', ')}.`);
  return body.map((values, line) => Object.fromEntries(header.map((key, index) => [key, values[index] ?? ''])).__withLine?.(line + 2) ?? { ...Object.fromEntries(header.map((key, index) => [key, values[index] ?? ''])), __line: line + 2 });
}

const isIsoDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00Z`).valueOf());
const bool = (value, label) => { if (!['true', 'false'].includes(value)) throw new Error(`${label} phải là true hoặc false.`); return value === 'true'; };

function validate(record) {
  const prefix = `Dòng ${record.__line}:`;
  if (!record.ten_goi.startsWith('[MẪU]') && process.env.ALLOW_APPROVED_NACENCOMM_IMPORT !== 'true') throw new Error(`${prefix} chỉ nhận dữ liệu [MẪU] nếu chưa có phê duyệt import.`);
  if (!/^\d+(\.\d+)?$/.test(record.don_gia)) throw new Error(`${prefix} đơn giá phải là số.`);
  if (!Number.isInteger(Number(record.thoi_han_thang)) || Number(record.thoi_han_thang) < 1) throw new Error(`${prefix} thời hạn phải là số nguyên dương.`);
  if (!isIsoDate(record.hieu_luc_tu) || !isIsoDate(record.hieu_luc_den)) throw new Error(`${prefix} ngày phải là YYYY-MM-DD hợp lệ.`);
  if (record.hieu_luc_den < record.hieu_luc_tu) throw new Error(`${prefix} hieu_luc_den phải lớn hơn hoặc bằng hieu_luc_tu.`);
  if (!record.nguoi_duyet) throw new Error(`${prefix} thiếu người duyệt; từ chối import.`);
  if (!['Draft', 'Approved'].includes(record.approval_status)) throw new Error(`${prefix} approval_status chỉ là Draft hoặc Approved.`);
  return {
    name: record.ten_goi, durationMonths: Number(record.thoi_han_thang), priceVnd: record.don_gia,
    priceDisplay: record.price_display, approvalStatus: record.approval_status,
    effectiveFrom: record.hieu_luc_tu, effectiveTo: record.hieu_luc_den,
    publicVisible: bool(record.cong_khai, `${prefix} công khai`), vatIncluded: bool(record.da_gom_vat, `${prefix} VAT`),
    features: ['[MẪU] Imported through reviewed CSV'], includedTokens: null, product: record.product_document_id,
  };
}

const args = process.argv.slice(2); const fileIndex = args.indexOf('--file'); const file = fileIndex >= 0 ? args[fileIndex + 1] : 'bang-gia-nacencomm.csv'; const apply = args.includes('--apply');
if (!file) throw new Error('Dùng --file <bang-gia-nacencomm.csv>.');
const records = parseCsv(await readFile(path.resolve(file), 'utf8')).map(validate);
if (!apply) { console.log(`DRY RUN PASS: ${records.length} PricingPlan [MẪU] hợp lệ; không ghi CMS.`); process.exit(0); }
const url = process.env.STRAPI_URL; const token = process.env.STRAPI_IMPORT_TOKEN;
if (!url || !token) throw new Error('--apply cần STRAPI_URL và STRAPI_IMPORT_TOKEN chỉ dùng development/staging.');
for (const data of records) {
  const response = await fetch(`${url.replace(/\/$/, '')}/api/pricing-plans`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) });
  if (!response.ok) throw new Error(`Tạo PricingPlan Draft thất bại: HTTP ${response.status}.`);
}
console.log(`IMPORTED DRAFT: ${records.length} PricingPlan.`);
