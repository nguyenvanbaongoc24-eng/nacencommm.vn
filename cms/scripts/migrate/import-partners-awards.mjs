import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const usage = 'Usage: node cms/scripts/migrate/import-partners-awards.mjs --source <external-curated-directory> [--output <external-report.json>]';

function parseArgs(argv) {
  const values = {};
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--apply') values.apply = true;
    else if (argument === '--source' || argument === '--output') {
      const value = argv[index + 1];
      if (!value || value.startsWith('--')) throw new Error(`${argument} requires a value.`);
      values[argument.slice(2)] = value;
      index += 1;
    } else throw new Error(`Unsupported argument: ${argument}`);
  }
  return values;
}

function isInside(child, parent) {
  return child === parent || child.startsWith(`${parent}${sep}`);
}

function readManifest(sourceDirectory) {
  const root = resolve(sourceDirectory);
  const manifestPath = resolve(root, 'manifest.json');
  if (!isInside(manifestPath, root) || !existsSync(manifestPath)) throw new Error('Curated manifest.json was not found.');
  const parsed = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (!Array.isArray(parsed)) throw new Error('Curated manifest must be an array.');
  return { root, entries: parsed };
}

function assertEntry(entry, root) {
  if (!entry || typeof entry !== 'object') throw new Error('Curated manifest has an invalid entry.');
  if (!['Partner', 'Award'].includes(entry.sourceType)) throw new Error('Curated manifest contains an unsupported source type.');
  if (typeof entry.name !== 'string' || !entry.name.trim()) throw new Error('Curated manifest entry has no name.');
  if (!Number.isInteger(entry.sourceId)) throw new Error('Curated manifest entry has no numeric sourceId.');
  if (entry.needsReview !== true) throw new Error('Curated manifest entries must keep needsReview=true.');
  if (typeof entry.file !== 'string' || !entry.file) throw new Error('Curated manifest entry has no media file.');
  const mediaPath = resolve(root, entry.file);
  if (!isInside(mediaPath, root) || !existsSync(mediaPath)) throw new Error(`Curated media file is missing for source ${entry.sourceType}:${entry.sourceId}.`);
  return { ...entry, mediaPath };
}

const orderOf = (entry) => (Number.isInteger(entry.rank) ? entry.rank : 0);
const sourceKey = (entry) => `legacy:${entry.sourceType.toLowerCase()}:${entry.sourceId}`;

/**
 * Produces a review-only plan. It deliberately contains no HTTP client and can
 * therefore never write to Strapi, old or new.
 */
export function createPartnerAwardDryRunPlan(entries, root) {
  const validated = entries.map((entry) => assertEntry(entry, root));
  const partners = validated
    .filter((entry) => entry.sourceType === 'Partner')
    .map((entry) => ({
      targetType: 'partner',
      action: 'would-create-draft',
      sourceFile: entry.file,
      data: {
        name: entry.name,
        order: orderOf(entry),
        publicVisible: false,
        consentStatus: 'pending',
        sourceId: sourceKey(entry),
        needsReview: true,
      },
    }));

  const seenAwardFiles = new Set();
  const duplicateAwards = [];
  const awards = [];
  for (const entry of validated.filter((candidate) => candidate.sourceType === 'Award')) {
    if (seenAwardFiles.has(entry.file)) {
      duplicateAwards.push({ sourceId: entry.sourceId, sourceFile: entry.file, reason: 'shared-media/localized-candidate' });
      continue;
    }
    seenAwardFiles.add(entry.file);
    awards.push({
      targetType: 'award',
      action: 'would-create-draft',
      sourceFile: entry.file,
      data: {
        title: entry.name,
        order: orderOf(entry),
        verifiedStatus: 'pending',
        sourceId: sourceKey(entry),
        needsReview: true,
        sourceNote: '[TODO xác nhận] Nội dung kế thừa cần chứng cứ trước khi Publish.',
      },
    });
  }

  return {
    mode: 'dry-run',
    destination: 'Strapi staging only (no request sent)',
    createdAt: new Date().toISOString(),
    summary: {
      partners: partners.length,
      awards: awards.length,
      withheldAwardDuplicates: duplicateAwards.length,
      writes: 0,
    },
    partners,
    awards,
    withheldAwardDuplicates: duplicateAwards,
  };
}

function defaultOutput(sourceRoot) {
  return resolve(sourceRoot, 'partner-award-import.dry-run.json');
}

export function runDryRun(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);
  if (options.apply) throw new Error('Apply mode is intentionally unavailable. This tool only prepares a staging dry-run.');
  if (!options.source) throw new Error(usage);
  const { root, entries } = readManifest(options.source);
  const report = createPartnerAwardDryRunPlan(entries, root);
  const output = resolve(options.output ?? defaultOutput(root));
  if (!isInside(output, root)) throw new Error('Dry-run output must remain inside the external curated directory.');
  writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`, { encoding: 'utf8' });
  return { output, report };
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  try {
    const { output, report } = runDryRun();
    console.log(`Dry-run complete: ${report.summary.partners} Partner, ${report.summary.awards} Award, ${report.summary.withheldAwardDuplicates} localized candidates withheld. Output: ${output}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Dry-run failed.');
    process.exitCode = 1;
  }
}
