import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const root = process.cwd();
const run = (script, file) => spawnSync(process.execPath, [script, '--file', file, '--dry-run'], { cwd: root, encoding: 'utf8' });

test('pricing import rejects missing approver and invalid effective range', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nacencomm-pricing-'));
  const file = path.join(dir, 'bang-gia-nacencomm.csv');
  await writeFile(file, 'ten_goi,product_document_id,thoi_han_thang,don_gia,hieu_luc_tu,hieu_luc_den,nguoi_duyet,approval_status,cong_khai,da_gom_vat,price_display\n[MẪU] Gói,p,12,100,2026-02-01,2026-01-01,,Approved,true,false,100 VNĐ\n');
  const result = run('scripts/import-pricing.mjs', file);
  assert.notEqual(result.status, 0);
  assert.match(`${result.stderr}${result.stdout}`, /hieu_luc_den|người duyệt/i);
});

test('document import rejects a checksum mismatch', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nacencomm-document-'));
  await writeFile(path.join(dir, 'file.txt'), '[MẪU] file thật');
  const file = path.join(dir, 'thu-vien-tai-lieu.csv');
  await writeFile(file, 'title,type,version,effective_date,checksum_sha256,file_path,owner,approver\n[MẪU] Tài liệu,guide,0.0.1,2026-01-01,0000000000000000000000000000000000000000000000000000000000000000,file.txt,[MẪU] Owner,[MẪU] Duyệt\n');
  const result = run('scripts/import-documents.mjs', file);
  assert.notEqual(result.status, 0);
  assert.match(`${result.stderr}${result.stdout}`, /SHA-256/i);
});
