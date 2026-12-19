// MAGNET entry program for make.fun's money-contributed bounty.
//
// The sponsored bounties named in BOUNTY.json are the entry itself.
// This program only validates that list and copies the file, unchanged,
// from the repository root into the grader's output directory. The
// house then counts paid entry fees from its own database.
//
// Local check, with the repository as the working directory:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repositoryRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(repositoryRoot, 'BOUNTY.json');
const handedInPath = join(outputDirectory, 'BOUNTY.json');

function fail(reason: string): never {
  console.error(`BOUNTY.json rejected: ${reason}`);
  process.exit(1);
}

let document: unknown;
try {
  document = JSON.parse(readFileSync(listPath, 'utf8'));
} catch {
  fail('the file is missing or is not valid JSON');
}

if (
  document === null ||
  typeof document !== 'object' ||
  Object.keys(document).some((key) => key !== 'bounties')
) {
  fail('the file must hold one field only, named bounties');
}

const named = (document as { bounties?: unknown }).bounties;

if (!Array.isArray(named) || named.length < 1 || named.length > 100) {
  fail('bounties must be a list holding between 1 and 100 addresses');
}

const addressPattern = /^https:\/\/make\.fun\/(bounty|c)\/[a-z0-9][a-z0-9-]*$/;
const slugPattern = /^[a-z0-9][a-z0-9-]*$/;
for (const item of named) {
  if (typeof item !== 'string' || !(addressPattern.test(item) || slugPattern.test(item))) {
    fail('every item must be a make.fun bounty address or slug');
  }
}

if (new Set(named).size !== named.length) {
  fail('the same bounty is named more than once');
}

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(listPath, handedInPath);
