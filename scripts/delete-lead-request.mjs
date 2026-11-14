#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

function option(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const input = option('--input');
const leadKey = option('--lead-key');
if (!input || !leadKey) {
  console.error('Usage: node scripts/delete-lead-request.mjs --input <local-fake-leads.json> --lead-key <key> [--dry-run]');
  process.exit(1);
}

const records = JSON.parse(await readFile(input, 'utf8'));
const match = Array.isArray(records) && records.find((record) => record.idempotencyKey === leadKey);
if (!match) {
  console.error('No matching local record. No data was deleted.');
  process.exit(1);
}

// No --apply mode exists. Deletion must be an audited, approved operation in
// Strapi after legal approval of retention, identity verification and backup policy.
console.log('DRY RUN: one matching local lead would be reviewed for deletion. No data was deleted.');
