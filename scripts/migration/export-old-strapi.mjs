#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ALLOWED_DISPLAY_NAMES = Object.freeze([
  'About Us-Highlight', 'Application', 'Customer and Partner', 'Development History',
  'Home Banner', 'News', 'News-category', 'PriceByBill', 'PriceByDuration',
  'PriceByTimeWithMaintain', 'PriceByTimeWithPackage', 'Prize', 'Product',
  'Product-FAQ', 'Product-HLPL', 'Solution-Highlight', 'Support Download',
  'Support Laws Document', 'Support Store', 'Support Template', 'Support User Guide',
  'About Us', 'Home Footer', 'Solution',
]);

export const EXCLUDED_DISPLAY_NAMES = Object.freeze(['Customer Contact Form', 'User']);
const ALLOWED = new Set(ALLOWED_DISPLAY_NAMES);
const EXCLUDED = new Set(EXCLUDED_DISPLAY_NAMES);
const API_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PII_FIELD_PATTERN = /email|phone|mobile|telephone|(?:^|[_-])tel(?:$|[_-])|contact(?:name|person|info)?|first[-_]?name|last[-_]?name|full[-_]?name|person(?:al)?[-_]?name|customer[-_]?contact/i;
const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);
const DEFAULT_PAGE_SIZE = 100;
const DEFAULT_DELAY_MS = 350;
const DEFAULT_RETRY_LIMIT = 4;
const APPROVED_BUSINESS_CONTACT_EXCEPTIONS = Object.freeze({
  'Home Footer': new Set([
    'attributes.email', 'attributes.supportEmail', 'attributes.phone',
    'attributes.hotline', 'attributes.hotlinePhone', 'attributes.telephone', 'attributes.tel',
  ]),
  'Support Store': new Set(['attributes.phone', 'attributes.telephone', 'attributes.tel']),
});
const APPROVED_BUSINESS_CONTACT_FIELDS = Object.freeze({
  'Home Footer': new Set([
    'email', 'supportEmail', 'phone', 'hotline', 'hotlinePhone', 'telephone', 'tel',
    'address', 'socialLinks', 'zaloUrl', 'messengerUrl', 'facebookUrl', 'certificateFile',
  ]),
  'Support Store': new Set(['title', 'address', 'phone', 'rank']),
});

class ExportHttpError extends Error {
  constructor(status) {
    super(`Old Strapi returned HTTP ${status}.`);
    this.status = status;
  }
}

const sleep = (milliseconds) => new Promise((resolveSleep) => setTimeout(resolveSleep, milliseconds));
const now = () => new Date().toISOString();

export function guessApiId(displayName, kind) {
  const base = displayName
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
  if (kind === 'single' || base.endsWith('s')) return base;
  return `${base}s`;
}

export function normalizeBaseUrl(value, { allowInsecureForTest = false } = {}) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('OLD_STRAPI_URL is not a valid URL.');
  }
  if (parsed.protocol !== 'https:' && !(allowInsecureForTest && parsed.protocol === 'http:')) {
    throw new Error('OLD_STRAPI_URL must use HTTPS.');
  }
  if (parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error('OLD_STRAPI_URL must be a plain Strapi origin.');
  }
  parsed.pathname = parsed.pathname.replace(/\/admin\/?$/, '/') || '/';
  if (parsed.pathname !== '/') throw new Error('OLD_STRAPI_URL must be the Strapi origin, not an API path.');
  return parsed.toString();
}

export function readCredentials(env = process.env, options) {
  if (!env.OLD_STRAPI_URL || !env.OLD_STRAPI_TOKEN) {
    throw new Error('OLD_STRAPI_URL and OLD_STRAPI_TOKEN are required.');
  }
  return { baseUrl: normalizeBaseUrl(env.OLD_STRAPI_URL, options), token: env.OLD_STRAPI_TOKEN };
}

export function assertGet(options = {}) {
  const method = (options.method ?? 'GET').toUpperCase();
  if (method !== 'GET') throw new Error('This exporter only permits GET requests.');
}

export function assertOutsideGitTree(outputDirectory, gitRoot) {
  const target = resolve(outputDirectory);
  const root = resolve(gitRoot);
  const pathFromRoot = relative(root, target);
  const outsideRoot = pathFromRoot === '..' || pathFromRoot.startsWith(`..${sep}`) || isAbsolute(pathFromRoot);
  if (!outsideRoot) {
    throw new Error('The export directory must be outside the Git working tree.');
  }
  return target;
}

function findGitRoot(startDirectory) {
  return execFileSync('git', ['-C', startDirectory, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
}

export function validateContentTypes(config) {
  if (!config || !Array.isArray(config.contentTypes) || config.contentTypes.length === 0) {
    throw new Error('The content-type configuration must contain contentTypes.');
  }
  const seen = new Set();
  return config.contentTypes.map((entry) => {
    const displayName = typeof entry?.displayName === 'string' ? entry.displayName.trim() : '';
    const kind = entry?.kind === 'single' ? 'single' : entry?.kind === 'collection' ? 'collection' : '';
    if (EXCLUDED.has(displayName) || !ALLOWED.has(displayName)) throw new Error(`Content type is not allowlisted: ${displayName || 'unknown'}.`);
    if (!kind || seen.has(displayName)) throw new Error(`Invalid or duplicate content type: ${displayName}.`);
    seen.add(displayName);
    const apiId = typeof entry.apiId === 'string' && entry.apiId.trim() ? entry.apiId.trim() : guessApiId(displayName, kind);
    if (!API_ID_PATTERN.test(apiId)) throw new Error(`Invalid API ID for ${displayName}.`);
    const configuredExceptions = Array.isArray(entry.piiFieldExceptions) ? entry.piiFieldExceptions : [];
    const approvedExceptions = APPROVED_BUSINESS_CONTACT_EXCEPTIONS[displayName] ?? new Set();
    const configuredBusinessFields = Array.isArray(entry.approvedBusinessContactFields) ? entry.approvedBusinessContactFields : [];
    const approvedBusinessFields = APPROVED_BUSINESS_CONTACT_FIELDS[displayName] ?? new Set();
    const approvedBusinessContactFields = configuredBusinessFields.map((field) => {
      if (typeof field !== 'string' || !approvedBusinessFields.has(field)) {
        throw new Error(`Unapproved business contact field for ${displayName}.`);
      }
      return field;
    });
    if (new Set(approvedBusinessContactFields).size !== approvedBusinessContactFields.length) {
      throw new Error(`Duplicate business contact field for ${displayName}.`);
    }
    const piiFieldExceptions = configuredExceptions.map((path) => {
      if (typeof path !== 'string' || !approvedExceptions.has(path)) {
        throw new Error(`Unapproved PII exception for ${displayName}.`);
      }
      return path;
    });
    if (new Set(piiFieldExceptions).size !== piiFieldExceptions.length) {
      throw new Error(`Duplicate PII exception for ${displayName}.`);
    }
    return { displayName, apiId, kind, approvedBusinessContactFields, piiFieldExceptions };
  });
}

async function writeJsonAtomic(path, value) {
  await mkdir(dirname(path), { recursive: true });
  const temporary = `${path}.tmp`;
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  await rename(temporary, path);
}

async function readJsonIfPresent(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    if (error?.code === 'ENOENT') return fallback;
    throw error;
  }
}

function redactedError(error) {
  if (error instanceof ExportHttpError) return `HTTP ${error.status}`;
  return 'request failed';
}

export function safeDiagnostic(error, token = '') {
  const message = error instanceof Error ? error.message : 'unknown error';
  const withoutToken = token ? message.replaceAll(token, '[redacted]') : message;
  return withoutToken.replace(/Bearer\s+[^\s]+/gi, 'Bearer [redacted]');
}

export async function fetchReadOnly(fetchImpl, url, token, options = {}) {
  assertGet(options);
  const retryLimit = options.retryLimit ?? DEFAULT_RETRY_LIMIT;
  const delayMs = options.delayMs ?? DEFAULT_DELAY_MS;
  for (let attempt = 0; attempt <= retryLimit; attempt += 1) {
    let response;
    try {
      const headers = { Accept: 'application/json' };
      if (options.sendAuthorization !== false) headers.Authorization = `Bearer ${token}`;
      response = await fetchImpl(url, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(options.timeoutMs ?? 30_000),
      });
    } catch {
      if (attempt === retryLimit) throw new Error('Old Strapi request failed.');
      await sleep(delayMs * 2 ** attempt);
      continue;
    }
    if (response.ok) return response;
    if (RETRYABLE_STATUS.has(response.status) && attempt < retryLimit) {
      const retryAfter = Number(response.headers?.get?.('retry-after'));
      await sleep(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : delayMs * 2 ** attempt);
      continue;
    }
    throw new ExportHttpError(response.status);
  }
  throw new Error('Old Strapi request failed.');
}

async function fetchJsonPage({ fetchImpl, baseUrl, token, apiId, kind, page, pageSize, localeAll, options }) {
  const query = new URLSearchParams({
    populate: '*',
    publicationState: 'preview',
  });
  if (kind === 'collection') {
    query.set('pagination[page]', String(page));
    query.set('pagination[pageSize]', String(pageSize));
  }
  if (localeAll) query.set('locale', 'all');
  const requestUrl = new URL(`/api/${apiId}`, baseUrl);
  requestUrl.search = query.toString();
  const response = await fetchReadOnly(fetchImpl, requestUrl, token, options);
  return response.json();
}

function suspiciousFieldNames(value, path = '', output = new Set()) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => suspiciousFieldNames(item, `${path}[${index}]`, output));
  } else if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      const nestedPath = path ? `${path}.${key}` : key;
      if (PII_FIELD_PATTERN.test(key)) output.add(nestedPath);
      suspiciousFieldNames(nested, nestedPath, output);
    }
  }
  return [...output].sort();
}

function disallowedPiiFieldNames(records, entry) {
  const exceptions = new Set(entry.piiFieldExceptions);
  return suspiciousFieldNames(records).filter((path) => {
    const recordPath = path.replace(/^\[\d+\]\./, '');
    if (exceptions.has(recordPath)) return false;

    // Strapi v4 puts translated attributes below this exact relation wrapper.
    // It may inherit an approved business contact exception, but only for the
    // same approved leaf attribute; arbitrary nested PII remains blocked.
    const localizedPath = recordPath.replace(
      /^attributes\.localizations\.data\[\d+\]\.attributes\./,
      'attributes.',
    );
    return !exceptions.has(localizedPath);
  });
}

function findMedia(value, output = new Map()) {
  if (Array.isArray(value)) {
    value.forEach((item) => findMedia(item, output));
    return output;
  }
  if (!value || typeof value !== 'object') return output;
  const record = value;
  const attributes = record.attributes && typeof record.attributes === 'object' ? record.attributes : record;
  if (typeof attributes.url === 'string' && (typeof attributes.mime === 'string' || typeof attributes.hash === 'string')) {
    const key = `${record.id ?? attributes.id ?? ''}:${attributes.url}`;
    output.set(key, { sourceId: record.id ?? attributes.id ?? null, url: attributes.url, mime: attributes.mime ?? null, alt: attributes.alternativeText ?? null });
  }
  Object.values(record).forEach((nested) => findMedia(nested, output));
  return output;
}

function extensionForMedia(media) {
  const pathExtension = extname(new URL(media.url, 'https://placeholder.invalid').pathname);
  if (/^\.[a-z0-9]{1,8}$/i.test(pathExtension)) return pathExtension.toLowerCase();
  const mimeExtension = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'application/pdf': '.pdf' }[media.mime];
  return mimeExtension ?? '.bin';
}

async function sha256File(path) {
  return createHash('sha256').update(await readFile(path)).digest('hex');
}

async function downloadMedia({ media, outputDirectory, baseUrl, token, fetchImpl, options }) {
  const mediaUrl = new URL(media.url, baseUrl);
  if (!['https:', 'http:'].includes(mediaUrl.protocol)) throw new Error('media URL uses an unsupported protocol');
  const sourceOrigin = new URL(baseUrl).origin;
  const response = await fetchReadOnly(fetchImpl, mediaUrl, token, { ...options, sendAuthorization: mediaUrl.origin === sourceOrigin });
  const bytes = Buffer.from(await response.arrayBuffer());
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const path = resolve(outputDirectory, 'media', `${sha256}${extensionForMedia(media)}`);
  try {
    const existing = await stat(path);
    if (!existing.isFile() || (await sha256File(path)) !== sha256) throw new Error('existing media checksum mismatch');
  } catch (error) {
    if (error?.code !== 'ENOENT' && error.message !== 'existing media checksum mismatch') throw error;
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, bytes);
  }
  return { ...media, sourceUrl: mediaUrl.toString(), sha256, bytes: bytes.length, path: relative(outputDirectory, path).replaceAll('\\', '/') };
}

async function exportContentType({ entry, outputDirectory, state, manifest, credentials, fetchImpl, pageSize, options }) {
  const rawPath = resolve(outputDirectory, 'raw', `${entry.apiId}.json`);
  const typeState = state.types[entry.apiId] ?? { displayName: entry.displayName, kind: entry.kind, nextPage: 1, status: 'pending' };
  state.types[entry.apiId] = typeState;
  if (typeState.status === 'complete' || typeState.status === 'not-found' || typeState.status === 'excluded-pii') return;

  const raw = await readJsonIfPresent(rawPath, { displayName: entry.displayName, apiId: entry.apiId, kind: entry.kind, records: [], pagination: null });
  const records = Array.isArray(raw.records) ? raw.records : [];
  const seen = new Set(records.map((record) => String(record?.id ?? JSON.stringify(record))));
  let page = typeState.nextPage ?? 1;
  let localeAll = typeState.localeAll ?? true;

  try {
    for (;;) {
      let payload;
      try {
        payload = await fetchJsonPage({ fetchImpl, baseUrl: credentials.baseUrl, token: credentials.token, apiId: entry.apiId, kind: entry.kind, page, pageSize, localeAll, options });
      } catch (error) {
        if (error instanceof ExportHttpError && error.status === 400 && localeAll) {
          localeAll = false;
          typeState.localeAll = false;
          continue;
        }
        if (error instanceof ExportHttpError && error.status === 404) {
          typeState.status = 'not-found';
          manifest.types[entry.apiId] = { displayName: entry.displayName, status: 'not-found', suggestedApiId: guessApiId(entry.displayName, entry.kind) };
          return;
        }
        throw error;
      }
      const pageRecords = Array.isArray(payload?.data)
        ? payload.data
        : payload?.data && entry.kind === 'single'
          ? [payload.data]
          : [];
      const piiFields = disallowedPiiFieldNames(pageRecords, entry);
      if (piiFields.length) {
        typeState.status = 'excluded-pii';
        manifest.types[entry.apiId] = { displayName: entry.displayName, status: 'excluded-pii', suspectedFields: piiFields, recordsRead: pageRecords.length };
        return;
      }
      for (const record of pageRecords) {
        const key = String(record?.id ?? JSON.stringify(record));
        if (!seen.has(key)) {
          seen.add(key);
          records.push(record);
        }
      }
      raw.records = records;
      raw.pagination = payload?.meta?.pagination ?? null;
      await writeJsonAtomic(rawPath, raw);
      typeState.nextPage = page + 1;
      typeState.localeAll = localeAll;

      const pagination = payload?.meta?.pagination;
      const pageCount = Number(pagination?.pageCount);
      const finished = entry.kind === 'single' || (Number.isFinite(pageCount) ? page >= pageCount : pageRecords.length < pageSize);
      if (finished) break;
      page += 1;
      await sleep(options.delayMs ?? DEFAULT_DELAY_MS);
    }

    const mediaEntries = [...findMedia(records).values()];
    const downloadedMedia = [];
    const mediaErrors = [];
    for (const media of mediaEntries) {
      try {
        downloadedMedia.push(await downloadMedia({ media, outputDirectory, baseUrl: credentials.baseUrl, token: credentials.token, fetchImpl, options }));
      } catch (error) {
        mediaErrors.push({ sourceId: media.sourceId, status: redactedError(error) });
      }
      await sleep(options.delayMs ?? DEFAULT_DELAY_MS);
    }
    typeState.status = 'complete';
    manifest.types[entry.apiId] = {
      displayName: entry.displayName,
      status: 'complete',
      records: records.length,
      localeAll,
      rawPath: relative(outputDirectory, rawPath).replaceAll('\\', '/'),
      media: downloadedMedia,
      mediaErrors,
    };
  } catch (error) {
    typeState.status = 'failed';
    manifest.types[entry.apiId] = { displayName: entry.displayName, status: 'failed', error: redactedError(error) };
  }
}

export async function runExport({ outputDirectory, config, credentials, fetchImpl = fetch, gitRoot, pageSize = DEFAULT_PAGE_SIZE, onlyDisplayNames, options = {} }) {
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) throw new Error('pageSize must be an integer from 1 to 100.');
  const target = assertOutsideGitTree(outputDirectory, gitRoot);
  const validatedContentTypes = validateContentTypes(config);
  const only = onlyDisplayNames === undefined ? null : new Set(onlyDisplayNames);
  if (only && (!only.size || [...only].some((displayName) => !ALLOWED.has(displayName)))) {
    throw new Error('The --only list must contain one or more allowlisted display names.');
  }
  const contentTypes = only ? validatedContentTypes.filter((entry) => only.has(entry.displayName)) : validatedContentTypes;
  if (only && contentTypes.length !== only.size) throw new Error('The --only list contains a type missing from this configuration.');
  await mkdir(target, { recursive: true });
  const statePath = resolve(target, 'progress.json');
  const manifestPath = resolve(target, 'manifest.json');
  const state = await readJsonIfPresent(statePath, { version: 1, types: {} });
  const manifest = await readJsonIfPresent(manifestPath, { version: 1, exportedAt: null, source: { apiVersion: '4.11.1', apiRoot: '/api' }, types: {} });

  for (const entry of contentTypes) {
    await exportContentType({ entry, outputDirectory: target, state, manifest, credentials, fetchImpl, pageSize, options });
    await writeJsonAtomic(statePath, state);
    await writeJsonAtomic(manifestPath, manifest);
  }
  manifest.exportedAt = now();
  await writeJsonAtomic(manifestPath, manifest);
  return manifest;
}

function parseArguments(argumentsList) {
  const values = new Map();
  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index];
    if (argument === '--output' || argument === '--config' || argument === '--page-size' || argument === '--only') values.set(argument, argumentsList[++index]);
    else if (argument === '--help') values.set('--help', 'true');
    else throw new Error('Unsupported argument. Use --help.');
  }
  return values;
}

function usage() {
  return 'Usage: node scripts/migration/export-old-strapi.mjs --output <outside-git-directory> [--config <path>] [--page-size 1..100] [--only "News,Home Footer"]';
}

async function main() {
  const args = parseArguments(process.argv.slice(2));
  if (args.has('--help')) {
    console.log(usage());
    return;
  }
  const outputDirectory = args.get('--output');
  if (!outputDirectory) throw new Error('Missing --output.');
  const scriptDirectory = dirname(fileURLToPath(import.meta.url));
  const configPath = resolve(args.get('--config') ?? resolve(scriptDirectory, 'old-strapi-content-types.json'));
  const config = JSON.parse(await readFile(configPath, 'utf8'));
  const credentials = readCredentials();
  const manifest = await runExport({
    outputDirectory,
    config,
    credentials,
    gitRoot: findGitRoot(scriptDirectory),
    pageSize: Number(args.get('--page-size') ?? DEFAULT_PAGE_SIZE),
    onlyDisplayNames: args.get('--only')?.split(',').map((value) => value.trim()).filter(Boolean),
  });
  const completed = Object.values(manifest.types).filter((entry) => entry.status === 'complete').length;
  const blocked = Object.values(manifest.types).filter((entry) => entry.status !== 'complete').length;
  console.log(`Export complete: ${completed} completed, ${blocked} needs review. See manifest.json.`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch((error) => {
    console.error(`Export did not start or did not finish: ${safeDiagnostic(error, process.env.OLD_STRAPI_TOKEN)}. No credentials were printed.`);
    process.exitCode = 1;
  });
}
