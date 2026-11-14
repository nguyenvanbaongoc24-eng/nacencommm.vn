#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

function option(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const input = option('--input');
const leadKey = option('--lead-key');
if (!input || !leadKey) {
  console.error('Usage: node scripts/export-lead-request.mjs --input <local-fake-leads.json> --lead-key <key> [--dry-run]');
  process.exit(1);
}

const records = JSON.parse(await readFile(input, 'utf8'));
const match = Array.isArray(records) && records.find((record) => record.idempotencyKey === leadKey);
if (!match) {
  console.error('No matching local record. No data was exported.');
  process.exit(1);
}

// This is intentionally dry-run only. A privacy officer must approve an audited
// Strapi export workflow before any production-capable implementation is added.
console.log('DRY RUN: one matching local lead would be exported through an approved secure channel. No file was written.');
